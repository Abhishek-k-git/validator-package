import { BaseValidator } from "./BaseValidator";
import { ValidationError } from "./ValidationError";

export class NumberValidator extends BaseValidator<number> {
    private validations: Array<(value: number) => boolean> = [];
    private errorMessages: string[] = [];

    constructor() {
        super();

        this.addValidation(
            (value) => typeof value === "number",
            "Value must be a number",
        );
    }

    private addValidation(
        validation: (value: number) => boolean,
        errorMsg: string,
    ) {
        this.validations.push(validation);
        this.errorMessages.push(errorMsg);
    }

    min(value: number, errorMsg?: string) {
        this.addValidation(
            (cur) => cur >= value,
            errorMsg || `Must be at least ${value}`,
        );
        return this;
    }

    max(value: number, errorMsg?: string) {
        this.addValidation(
            (cur) => cur <= value,
            errorMsg || `Must be at most ${value}`,
        );
        return this;
    }

    int(errorMsg?: string) {
        this.addValidation(
            (cur) => Number.isInteger(cur),
            errorMsg || `Must be an integer`,
        );
        return this;
    }

    actual(value: number, errorMsg?: string) {
        this.addValidation(
            (cur) => cur === value,
            errorMsg || `Value must match ${value}`,
        );
        return this;
    }

    validate(value: unknown) {
        const errors: string[] = [];

        for (let i = 0; i < this.validations.length; i++) {
            const validation = this.validations[i];
            const errorMsg = this.errorMessages[i];

            try {
                if (!validation(value as number)) errors.push(errorMsg);
            } catch (error) {
                errors.push(`Validation error: ${error}`);
            }
        }

        return {
            isValid: errors.length === 0,
            errors,
        };
    }

    parse(value: unknown) {
        const result = this.validate(value);
        if (!result.isValid)
            throw new ValidationError(result.errors as string[]);

        return value as number;
    }
}
