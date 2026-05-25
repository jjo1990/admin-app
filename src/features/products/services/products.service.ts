import { api } from "../../../api/axios";
import type { Product } from "../types";

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await api.get<Product[]>("/productos/");
  return data;
};

export interface CreateProductData {
  nombre: string;
  descripcion?: string | null;
  precio_base: number;
  stock_cantidad?: number;
  disponible?: boolean;
  categoria_ids?: number[];
  ingrediente_ids?: number[];
}

export interface UpdateProductData {
  nombre?: string;
  descripcion?: string | null;
  precio_base?: number;
  stock_cantidad?: number;
  disponible?: boolean;
  categoria_ids?: number[];
  ingrediente_ids?: number[];
}

export const createProduct = async (data: CreateProductData): Promise<Product> => {
  const { data: result } = await api.post<Product>("/productos/", data);
  return result;
};

export const updateProduct = async (id: number, data: UpdateProductData): Promise<Product> => {
  const { data: result } = await api.patch<Product>(`/productos/${id}`, data);
  return result;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await api.delete(`/productos/${id}`);
};
