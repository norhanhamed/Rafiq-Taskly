
import { z } from 'zod'

export const ProjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, 'Project title must be at least 3 characters.')
        .max(100, 'maximum 100 char' ),

    description: z
         .string()
        .trim()
        .min(10, 'description atleast 3 chars')
        .max(500, 'maximum 500 char' )
        .optional(),


})

export type ProjectsFormValues = z.infer<typeof ProjectSchema>