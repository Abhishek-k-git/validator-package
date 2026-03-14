import { ValidationError } from "./validators/ValidationError";
import { schema } from "./validators";

try {
    // console.log(
    //     schema
    //         .boolean()
    //         .false()
    //         .parse(1 < 2),
    // );
    // console.log(
    //     schema
    //         .number()
    //         .actual(100)
    //         .parse(10 * 10),
    // );
    // console.log(schema.string().min(10).max(20).parse("hello world"));
    // console.log(schema.input().password().parse("38D9383k@dkdjk"));
    // console.log(schema.input().email().parse("test@gmail.com"));
    // console.log(schema.input().password().parse("38D9383k@dkdjk"));
    // console.log(schema.input().phone().parse("9876543210"));
    // console.log(
    //     schema.input().uuid().parse("550e8400-e29b-41d4-a716-446655440000"),
    // );
    // console.log(schema.input().url().parse("https://www.google.com"));
    // console.log(schema.input().alphanumeric().parse("abc123XYZ"));
    // console.log(schema.input().enum(["admin", "user", "guest"]).parse("admin"));
    // console.log(schema.input().date().parse("2026-03-14"));
    // console.log(schema.input().date().parse("2026-03-14T10:30:00Z"));
    // console.log(schema.input().date().parse("2026-03-14T10:30:00Z"));
    // console.log(
    //     schema.input().email().min(10).max(50).parse("example@gmail.com"),
    // );

    // console.log(schema.input().email().safeParse("invalidEmail"));
    // console.log(schema.input().password().safeParse("weak"));
    // console.log(schema.input().phone().safeParse("123"));

    // console.log(
    //     schema
    //         .array()
    //         .min(3)
    //         .max(5)
    //         .exact(3)
    //         .of(schema.string())
    //         .parse(["first", "second", "third"]),
    // );

    const userSchema = schema.object.create({
        name: schema.string(),
        email: schema.input().email(),
        age: schema.number(),
        gender: schema.input().enum(["male", "female", "other"]),
        isActive: schema.boolean(),
    });

    const user = {
        name: 6,
        email: 7,
        age: 32,
        gender: "male",
        isActive: false,
    };

    console.log(userSchema.parse(user));

    // const newUserSchema = schema.object
    //     .chain()
    //     .field("name", schema.string())
    //     .field("email", schema.input().email())
    //     .field("age", schema.number())
    //     .field("gender", schema.input().enum(["male", "female", "other"]))
    //     .field("isActive", schema.boolean())
    //     .build();

    // type newUserType = typeof newUserSchema.__type;

    // const newUser: newUserType = {
    //     name: "ana bale",
    //     email: "anable@mail.com",
    //     age: 22,
    //     gender: "female",
    //     isActive: false,
    // };

    // console.log(newUserSchema.parse(newUser));
} catch (error) {
    if (error instanceof ValidationError) {
        console.error(error.errors);
    }
}
