import z from "zod";

export const loginSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email Is Required")
      .email("This Email Is Not Valid"),

    password: z
      .string()
      .min(1, "Password Is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character"
      ),

  })
export type loginValuesType = z.infer<typeof loginSchema>;