
import { z } from "zod";

export const searchSchema = z.object({
  search: z.string()
    .trim()
    .min(1, "Escribe lo que buscas")
    .max(60, "Máximo 60 caracteres"),
});

export type SearchFormData = z.infer<
  typeof searchSchema
>;
