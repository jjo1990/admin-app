import { api } from "../../../api/axios";
import type { Category } from "../types";

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await api.get<Category[]>("/categorias/");
  return data;
};

export interface CreateCategoryData {
  nombre: string;
  descripcion?: string | null;
  imagen_url?: string | null;
  parent_id?: number | null;
}

export interface UpdateCategoryData {
  nombre?: string;
  descripcion?: string | null;
  imagen_url?: string | null;
  parent_id?: number | null;
}

export const createCategory = async (data: CreateCategoryData): Promise<Category> => {
  const { data: result } = await api.post<Category>("/categorias/", data);
  return result;
};

export const updateCategory = async (id: number, data: UpdateCategoryData): Promise<Category> => {
  const { data: result } = await api.patch<Category>(`/categorias/${id}`, data);
  return result;
};

export const deleteCategory = async (id: number): Promise<void> => {
  await api.delete(`/categorias/${id}`);
};
