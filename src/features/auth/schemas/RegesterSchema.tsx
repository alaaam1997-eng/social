import { differenceInYears } from "date-fns";
import z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is Required!")
      .min(3, "Name At least 3 chars")
      .max(10, "Name Max Chars are 10"),

    username: z
      .string()
      .min(1, "Username is Required!")
      .min(3, "Username At least 3 chars")
      .max(10, "Username Max Chars are 10"),

    email: z
      .string()
      .min(1, "Email Is Required")
      .email("This Email Is Not Valid"),

    dateOfBirth: z
      .string()
      .min(1, "DOB Is Required")
      .refine(
        (value) => new Date(value) <= new Date(),
        "Cannot Choose A Future Date"
      )
      .refine(
        (value) => differenceInYears(new Date(), new Date(value)) >= 16,
        "At least 16YO"
      ),

    gender: z.enum(["male", "female"], {
      error: "Gender Is Required",
    }),

    password: z
      .string()
      .min(1, "Password Is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character"
      ),

    rePassword: z.string().min(1, "Please Confirm Your Password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords Do Not Match",
    path: ["rePassword"],
  })
export type registerValuesType = z.infer<typeof registerSchema>;