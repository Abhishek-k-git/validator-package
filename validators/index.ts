import { ArrayValidator } from "./ArrayValidator";
import { BaseValidator } from "./BaseValidator";
import { BooleanValidator } from "./BooleanValidator";
import { InputValidator } from "./InputValidator";
import { NumberValidator } from "./NumberValidator";
import { ObjectValidator } from "./ObjectValidator";
import { StringValidator } from "./StringValidator";

export const schema = {
    boolean: () => new BooleanValidator(),
    number: () => new NumberValidator(),
    string: () => new StringValidator(),
    input: () => new InputValidator(),
    array: <T = unknown>(elementValidator?: BaseValidator<T>) =>
        new ArrayValidator(elementValidator),
    object: {
        create: <T extends Record<string, BaseValidator<any>>>(shape: T) =>
            ObjectValidator.create(shape),
        chain: () => new ObjectValidator(),
    },
};
