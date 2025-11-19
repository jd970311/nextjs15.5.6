import { object, string, } from "zod"

export const signInSchema = object({
  email: string().trim().email(),
  password: string().trim().min(6).max(20),
})
