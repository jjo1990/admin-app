import { useState, useEffect } from "react";
import type { Product } from "../types";

interface Props {
  product?: Product | null;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const ProductForm = ({ product, onSubmit, onCancel, loading }: Props) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precioBase, setPrecioBase] = useState("");
  const [stock, setStock] = useState("");
  const [disponible, setDisponible] = useState(true);

  useEffect(() => {
    if (product) {
      setNombre(product.nombre);
      setDescripcion(product.descripcion ?? "");
      setPrecioBase(String(product.precio_base));
      setStock(String(product.stock_cantidad));
      setDisponible(product.disponible);
    } else {
      setNombre("");
      setDescripcion("");
      setPrecioBase("");
      setStock("0");
      setDisponible(true);
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      nombre,
      descripcion: descripcion || null,
      precio_base: Number(precioBase),
      stock_cantidad: Number(stock),
      disponible,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full border border-gray-300 rounded-xl px-4 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
        <textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-2 resize-none"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
          <input
            type="number"
            step="0.01"
            value={precioBase}
            onChange={(e) => setPrecioBase(e.target.value)}
            required
            min={0}
            className="w-full border border-gray-300 rounded-xl px-4 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
            min={0}
            className="w-full border border-gray-300 rounded-xl px-4 py-2"
          />
        </div>
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={disponible}
          onChange={(e) => setDisponible(e.target.checked)}
          className="w-5 h-5"
        />
        <span className="text-sm font-medium text-gray-700">Disponible</span>
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Guardando..." : product ? "Guardar cambios" : "Crear producto"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold transition"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
