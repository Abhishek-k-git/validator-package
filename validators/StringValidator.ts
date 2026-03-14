import { BaseValidator } from "./BaseValidator";
import { ValidationError } from "./ValidationError";

export class StringValidator extends BaseValidator<string> {
    private validations: Array<(value: string) => boolean> = [];
    private errorMessages: string[] = [];

    constructor() {
        super();

        this.addValidations(
            (cur) => typeof cur === "string",
            "Value must be an string",
        );
    }

    protected addValidations(
        validation: (value: string) => boolean,
        errorMsg: string,
    ) {
        this.validations.push(validation);
        this.errorMessages.push(errorMsg);
    }

    min(value: number, errorMsg?: string) {
        this.addValidations(
            (cur) => cur.length >= value,
            errorMsg || `Must be at least ${value} characters long`,
        );
        return this;
    }

    max(value: number, errorMsg?: string) {
        this.addValidations(
            (cur) => cur.length <= value,
            errorMsg || `Must be at most ${value} characters long`,
        );
        return this;
    }

    exact(value: number, errorMsg?: string) {
        this.addValidations(
            (cur) => cur.length === value,
            errorMsg || `Must be ${value} characters long`,
        );
        return this;
    }

    actual(value: string, errorMsg?: string) {
        this.addValidations(
            (cur) => value === cur,
            errorMsg || `Must be equal to ${value}`,
        );
        return this;
    }

    regex(pattern: RegExp, errorMsg?: string) {
        this.addValidations(
            (cur: string) => pattern.test(cur),
            errorMsg || "Invalid string format",
        );
        return this;
    }

    validate(value: unknown) {
        const errors: string[] = [];

        for (let i = 0; i < this.validations.length; i++) {
            const validation = this.validations[i];
            const errorMsg = this.errorMessages[i];

            try {
                if (!validation(value as string)) errors.push(errorMsg);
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

        return value as string;
    }
}
