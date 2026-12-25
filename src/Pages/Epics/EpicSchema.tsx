
import { z } from 'zod'

export const EpicSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'Epic title must be at least 3 characters.')
        .max(100, 'Maximum 100 characters.'),

        deadline: z
    .string()
    .optional()
    .refine(
        (date) => !date || date >= new Date().toISOString().split('T')[0],
        'Deadline cannot be before today.'
    ),
 
})

export type EpicFormValues = z.infer<typeof EpicSchema>
