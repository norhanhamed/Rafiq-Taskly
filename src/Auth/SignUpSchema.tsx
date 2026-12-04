
import { z } from 'zod'

export const signupSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(3, 'Name must be at least 3 characters')
            .max(50, 'Name must not exceed 50 characters')
            .regex(
                /^[\p{L}]+(?: [\p{L}]+)*$/u,
                'Name must contain letters only and single spaces between words',),


        email: z
            .string()
            .trim()
            .min(1, 'Email is required')
            .email('Please enter a valid email address'),

       
   
password: z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters')
  .max(64, 'Password must not exceed 64 characters')
  .regex(/^\S+$/, 'Password must not contain whitespace')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9\s]/, 'Password must contain at least one special character'),

jobTitle: z.string().optional(),



confirmPassword: z
  .string()
  .min(1, 'Confirm password is required'),
    })


   
.refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})


export type SignupFormValues = z.infer<typeof signupSchema>
