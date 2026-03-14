import { BaseValidator } from "./BaseValidator";
import { ValidationError } from "./ValidationError";

export class ArrayValidator<T = unknown> extends BaseValidator<Array<T>> {
    private validations: Array<(value: T[]) => boolean> = [];
    private errorMessages: string[] = [];

    constructor(private elementValidator?: BaseValidator<T>) {
        super();

        this.addValidations(
            (cur) => Array.isArray(cur),
            "Value must be an array",
        );
    }

    private addValidations(
        validation: (value: T[]) => boolean,
        errorMsg: string,
    ) {
        this.validations.push(validation);
        this.errorMessages.push(errorMsg);
    }

    min(value: number, errorMsg?: string) {
        this.addValidations(
            (cur) => cur.length >= value,
            errorMsg || `Must have at least ${value} elements`,
        );
        return this;
    }

    max(value: number, errorMsg?: string) {
        this.addValidations(
            (cur) => cur.length <= value,
            errorMsg || `Must have at most ${value} elements`,
        );
        return this;
    }

    exact(value: number, errorMsg?: string) {
        this.addValidations(
            (cur) => cur.length === value,
            errorMsg || `Must have exactly ${value} elements`,
        );
        return this;
    }

    unique(value: number, errorMsg?: string) {
        this.addValidations((cur) => {
            const set = new Set(cur);
            return set.size === cur.length;
        }, errorMsg || `All elements must be unique`);
        return this;
    }

    of<U extends T>(validator: any): ArrayValidator<U> {
        const newValidator = new ArrayValidator<U>(validator);
        newValidator.validations = [...this.validations];
        newValidator.errorMessages = [...this.errorMessages];

        newValidator.addValidations((cur) => {
            if (!validator) return true;

            return cur.every((item) => {
                try {
                    validator.parse(item);
                    return true;
                } catch (error) {
                    return false;
                }
            });
        }, `Elements must match the required type`);

        return newValidator;
    }

    validate(value: unknown): { isValid: boolean; errors: string[] } {
        const errors: string[] = [];

        for (let i = 0; i < this.validations.length; i++) {
            const validation = this.validations[i];
            const errorMsg = this.errorMessages[i];

            try {
                if (!validation(value as T[])) errors.push(errorMsg);
            } catch (error) {
                errors.push(`Validation error: ${error}`);
            }
        }

        return {
            isValid: errors.length === 0,
            errors,
        };
    }

    parse(value: unknown): T[] {
        const result = this.validate(value);
        if (!result.isValid)
            throw new ValidationError(result.errors as string[]);

        if (this.elementValidator) {
            const array = value as T[];
            return array.map((item, index) => {
                try {
                    return this.elementValidator!.parse(item);
                } catch (error) {
                    throw new ValidationError([
                        `Element at ${index}: ${error}`,
                    ]);
                }
            });
        }

        return value as T[];
    }
}
