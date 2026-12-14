
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Falta configurar GEMINI_API_KEY");
}

const ai = new GoogleGenAI({ apiKey });

export async function askGemini(message: string) {
  const interaction = await ai.interactions.create({
    model: "gemini-4-hydrogen",
    system_instruction: `
      Eres VECI AI, el asistente de una aplicación
      de comercio local.

      Ayudas a los usuarios a:
      - Encontrar productos.
      - Buscar opciones según su presupuesto.
      - Comparar productos.
      - Crear descripciones para publicaciones.
      - Recomendar productos.

      Responde en español, de forma clara y amable.

      No inventes precios ni disponibilidad.
      Si no tienes datos reales, indícalo.
    `,
    input: message,
  });

  return interaction.output_text;
}
