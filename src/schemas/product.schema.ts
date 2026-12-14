
import { z } from "zod";

export const productSchema = z.object({
  name: z.string()
    .min(3, "El nombre es demasiado corto"),

  description: z.string()
    .min(5, "Escribe una descripción"),

  price: z.coerce.number()
    .positive("El precio debe ser mayor que cero"),

  category: z.string()
    .min(1, "Selecciona una categoría"),
});

export type ProductFormData = z.infer<
  typeof productSchema
>;
