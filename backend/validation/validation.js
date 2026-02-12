import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),

  email: z.string().trim().toLowerCase().email("Invalid email format"),

  password: z.string().trim().min(6, "Password must be at least 6 characters"),
});

export const signinSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email format"),

  password: z.string().trim().min(6, "Password must be at least 6 characters"),
});
