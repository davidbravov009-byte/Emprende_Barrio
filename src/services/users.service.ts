
import type { User } from "../types/user.types";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function getUser(id: string): Promise<User> {
  const response = await fetch(`${API_URL}/users/${id}`);

  if (!response.ok) {
    throw new Error("No se encontró el usuario");
  }

  return response.json();
}
