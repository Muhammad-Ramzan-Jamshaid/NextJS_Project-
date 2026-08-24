import {z} from 'zod'

export const messageSchema = z.object({
    message: z.string().
    min(20,{message:"Message must be at least 20 characters long"}
    ).max(30 ,{message:"Message must be at most 30 characters long"})
});