import type { Ingredient } from "../types";

interface Props {
  ingredients: Ingredient[];
  role: "ADMIN" | "EMPLOYEE";
  onEdit?: (item: Ingredient) => void;
  onDelete?: (id: number) => void;
}

export const IngredientsTable = ({ ingredients, role, onEdit, onDelete }: Props) => {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow">
      <table className="w-full">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-4">Nombre</th>
            <th className="p-4">Descripción</th>
            <th className="p-4">Alérgeno</th>
            <th className="p-4">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {ingredients.map((item) => (
            <tr key={item.id} className="border-t hover:bg-gray-50">
              <td className="p-4 font-medium">{item.nombre}</td>
              <td className="p-4 text-gray-500">{item.descripcion ?? "—"}</td>
              <td className="p-4">
                {item.es_alergeno ? (
                  <span className="text-red-600 font-medium">Sí</span>
                ) : (
                  <span className="text-green-600">No</span>
                )}
              </td>
              <td className="p-4">
                {role === "ADMIN" ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit?.(item)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => onDelete?.(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Eliminar
                    </button>
                  </div>
                ) : (
                  <span className="text-gray-400">Solo lectura</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
