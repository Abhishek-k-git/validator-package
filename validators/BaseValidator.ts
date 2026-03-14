interface IBaseValidator<T> {
    parse(value: unknown): T;
    validate(value: unknown): {
        isValid: boolean;
        errors: string[] | Record<string, string[]>;
    };
}

export abstract class BaseValidator<T> implements IBaseValidator<T> {
    parse(value: unknown): T {
        throw new Error("Method not implemented");
    }

    safeParse(
        value: unknown,
    ):
        | { success: true; data: T }
        | { success: false; errors: string[] | Record<string, string[]> } {
        const result = this.validate(value);

        if (!result.isValid) {
            return {
                success: false,
                errors: result.errors,
            };
        }

        return {
            success: true,
            data: value as T,
        };
    }

    validate(value: unknown): {
        isValid: boolean;
        errors: string[] | Record<string, string[]>;
    } {
        throw new Error("Method not implemented");
    }

    readonly __type?: T;
}
