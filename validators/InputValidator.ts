import { StringValidator } from "./StringValidator";

export class InputValidator extends StringValidator {
    uuid(errorMsg?: string) {
        const uuidRegex =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

        return this.regex(uuidRegex, errorMsg || "Invalid UUID");
    }

    email(errorMsg?: string) {
        const emailRegex =
            /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

        return this.regex(emailRegex, errorMsg || "Invalid email format");
    }

    password(errorMsg?: string) {
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

        return this.regex(
            passwordRegex,
            errorMsg ||
                "Password must contain uppercase, lowercase, number, special character and be at least 8 characters",
        );
    }

    phone(errorMsg?: string) {
        const phoneRegex = /^[6-9]\d{9}$/;

        return this.regex(phoneRegex, errorMsg || "Invalid phone number");
    }

    alphanumeric(errorMsg?: string) {
        const regex = /^[a-zA-Z0-9]+$/;

        return this.regex(regex, errorMsg || "Value must be alphanumeric");
    }

    date(errorMsg?: string) {
        this.addValidations(
            (cur) => !isNaN(Date.parse(cur)),
            errorMsg || "Invalid date",
        );
        return this;
    }

    url(errorMsg?: string) {
        const urlRegex =
            /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,})([\/\w\-.]*)*\/?$/;

        return this.regex(urlRegex, errorMsg || "Invalid URL format");
    }

    enum(values: string[], errorMsg?: string) {
        this.addValidations(
            (cur) => values.includes(cur),
            errorMsg || `Value must be one of: ${values.join(", ")}`,
        );
        return this;
    }

    fileExtension(extensions: string[], errorMsg?: string) {
        const normalized = extensions.map((ext) =>
            ext.startsWith(".") ? ext.toLowerCase() : `.${ext.toLowerCase()}`,
        );

        this.addValidations(
            (cur: string) => {
                const lower = cur.toLowerCase();
                return normalized.some((ext) => lower.endsWith(ext));
            },
            errorMsg ||
                `File must have one of the following extensions: ${extensions.join(", ")}`,
        );
        return this;
    }
}
