import { BaseValidator } from "./BaseValidator";
import { ValidationError } from "./ValidationError";

export class BooleanValidator extends BaseValidator<boolean> {
    private validations: Array<(value: boolean) => boolean> = [];
    private errorMessages: string[] = [];

    constructor() {
        super();

        this.addValidations(
            (cur) => typeof cur === "boolean",
            "Value must be a boolean",
        );
    }

    private addValidations(
        validation: (value: boolean) => boolean,
        errorMsg: string,
    ) {
        this.validations.push(validation);
        this.errorMessages.push(errorMsg);
    }

    true(errorMsg?: string) {
        this.addValidations(
            (cur) => cur === true,
            errorMsg || "Value must be true",
        );
        return this;
    }

    false(errorMsg?: string) {
        this.addValidations(
            (cur) => cur === false,
            errorMsg || "Value must be false",
        );
        return this;
    }

    validate(value: unknown) {
        const errors: string[] = [];

        for (let i = 0; i < this.validations.length; i++) {
            const validation = this.validations[i];
            const errorMsg = this.errorMessages[i];

            try {
                if (!validation(value as boolean)) errors.push(errorMsg);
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
        // if (!result.isValid) throw new Error(result.errors.join(", "));
        if (!result.isValid) throw new ValidationError(result.errors as string[]);

        return value as boolean;
    }
}
