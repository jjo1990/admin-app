import { useState, useEffect } from "react";
import type { Ingredient } from "../types";

interface Props {
  ingredient?: Ingredient | null;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const IngredientForm = ({ ingredient, onSubmit, onCancel, loading }: Props) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [esAlergeno, setEsAlergeno] = useState(false);

  useEffect(() => {
    if (ingredient) {
      setNombre(ingredient.nombre);
      setDescripcion(ingredient.descripcion ?? "");
      setEsAlergeno(ingredient.es_alergeno);
    } else {
      setNombre("");
      setDescripcion("");
      setEsAlergeno(false);
    }
  }, [ingredient]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      nombre,
      descripcion: descripcion || null,
      es_alergeno: esAlergeno,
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
          rows={2}
        />
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={esAlergeno}
          onChange={(e) => setEsAlergeno(e.target.checked)}
          className="w-5 h-5"
        />
        <span className="text-sm font-medium text-gray-700">Es alérgeno</span>
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Guardando..." : ingredient ? "Guardar cambios" : "Crear ingrediente"}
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
