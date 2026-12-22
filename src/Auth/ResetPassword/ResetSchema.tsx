import { z } from 'zod'


export const ResetSchema = z.object({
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


         
    confirmPassword: z
      .string()
      .min(1, 'Confirm password is required'),
  })

  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  
    
})

export type ResetPassValues = z.infer<typeof ResetSchema>