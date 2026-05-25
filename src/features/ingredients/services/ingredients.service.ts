import { api } from "../../../api/axios";
import type { Ingredient } from "../types";

export const getIngredients = async (): Promise<Ingredient[]> => {
  const { data } = await api.get<Ingredient[]>("/ingredientes/");
  return data;
};

export interface CreateIngredientData {
  nombre: string;
  descripcion?: string | null;
  es_alergeno?: boolean;
}

export interface UpdateIngredientData {
  nombre?: string;
  descripcion?: string | null;
  es_alergeno?: boolean;
}

export const createIngredient = async (data: CreateIngredientData): Promise<Ingredient> => {
  const { data: result } = await api.post<Ingredient>("/ingredientes/", data);
  return result;
};

export const updateIngredient = async (id: number, data: UpdateIngredientData): Promise<Ingredient> => {
  const { data: result } = await api.patch<Ingredient>(`/ingredientes/${id}`, data);
  return result;
};

export const deleteIngredient = async (id: number): Promise<void> => {
  await api.delete(`/ingredientes/${id}`);
};
