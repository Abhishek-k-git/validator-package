import { BaseValidator } from "./BaseValidator";
import { ValidationError } from "./ValidationError";

type InferSchema<T> = T extends BaseValidator<infer U> ? U : never;
type Flatten<T> = {} & { [K in keyof T]: T[K] };

export class ObjectValidator<
    T extends Record<string, any> = {},
> extends BaseValidator<T> {
    private shape: { [K in keyof T]: any } = {} as any;

    field<K extends string, V>(
        name: K,
        validator: BaseValidator<V>,
    ): ObjectValidator<T & Record<K, V>> {
        this.shape[name as keyof T] = validator;
        return this as unknown as ObjectValidator<T & Record<K, V>>;
    }

    static create<T extends Record<string, BaseValidator<any>>>(
        shape: T,
    ): ObjectValidator<{ [K in keyof T]: InferSchema<T[K]> }> {
        return new ObjectValidator().extend(shape);
    }

    extend<S extends Record<string, BaseValidator<any>>>(
        shape: S,
    ): ObjectValidator<T & { [K in keyof S]: InferSchema<S[K]> }> {
        const newShape = { ...this.shape, ...shape };
        const validator = new ObjectValidator<
            T & {
                [K in keyof S]: InferSchema<S[K]>;
            }
        >();
        (validator as any).shape = newShape;
        return validator;
    }

    validate(value: unknown) {
        const errors: Record<string, string[]> = {};

        if (
            typeof value !== "object" ||
            value === null ||
            Array.isArray(value)
        ) {
            return {
                isValid: false,
                errors: { root: ["Must be an object"] },
            };
        }

        const obj = value as Record<string, unknown>;
        let allValid = true;

        for (const [fieldName, validator] of Object.entries(this.shape)) {
            const fieldValue = obj[fieldName];

            if (validator && validator.validate) {
                const result = validator.validate(fieldValue);
                if (!result.isValid) {
                    errors[fieldName] = result.errors;
                    allValid = false;
                }
            } else if (validator && validator.parse) {
                try {
                    validator.parse(fieldName);
                } catch (error) {
                    errors[fieldName] = [String(error)];
                    allValid = false;
                }
            }
        }

        return {
            isValid: allValid,
            errors,
        };
    }

    parse(value: unknown): T {
        const result = this.validate(value);
        if (!result.isValid) {
            const errorMessages = Object.entries(result.errors).map(
                ([field, errors]) => `${field}: ${errors.join(", ")}`,
            );
            throw new ValidationError(errorMessages);
        }
        return value as T;
    }

    build(): ObjectValidator<Flatten<T>> {
        return this as unknown as ObjectValidator<Flatten<T>>;
    }
}
