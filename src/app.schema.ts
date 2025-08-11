import { z } from "zod";

export const AppSchema = z.object({
    password: z.string(),
    password_confirmation: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    age: z.number()
}).required();

export type AppzodSchema = z.infer<typeof AppSchema>;
