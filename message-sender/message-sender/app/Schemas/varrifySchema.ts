import {z } from "zod";

export const varrifySchema = z.object({
  code: z.string().
    length(6, { message: "Varify code must be exactly 6 characters long" }),
})