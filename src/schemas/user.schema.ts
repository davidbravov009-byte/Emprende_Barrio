
import { z } from "zod";

export const userSchema = z.object({
  name: z.string()
    .min(3, "Ingresa tu nombre"),

  email: z.string()
    .email("Correo electrónico inválido"),

  password: z.string()
    .min(8, "Mínimo 8 caracteres"),
});

export type UserFormData = z.infer<
  typeof userSchema
>;
