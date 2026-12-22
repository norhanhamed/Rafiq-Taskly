
import { z } from 'zod'

export const EpicSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'Epic title must be at least 3 characters.')
        .max(100, 'Maximum 100 characters.'),

   description: z
    .string()
    .trim()
    .max(500, 'Maximum 500 characters.')
    .optional(),
    assignee_id: z.string().optional(),

    deadline: z.string().optional(),
})

export type EpicFormValues = z.infer<typeof EpicSchema>
