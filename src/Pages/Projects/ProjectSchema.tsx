
import { z } from 'zod'

export const ProjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, 'name is required')
        .max(100, 'maximum 100 char' ),

    description: z
         .string()
        .trim()
        .min(10, 'description is required')
        .max(500, 'maximum 500 char' ),

})

export type LoginFormValues = z.infer<typeof ProjectSchema>