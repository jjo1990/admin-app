export interface CategoriaDTO {
  id: number;
  nombre: string;
}

export interface IngredienteDTO {
  id: number;
  nombre: string;
}

export interface Product {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio_base: number;
  imagenes_url: string[];
  stock_cantidad: number;
  disponible: boolean;
  categorias: CategoriaDTO[];
  ingredientes: IngredienteDTO[];
  created_at: string;
  updated_at: string;
}
