import { z } from 'zod'


export const ForgetSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
})

export type ForgetPasswordValues = z.infer<typeof ForgetSchema>