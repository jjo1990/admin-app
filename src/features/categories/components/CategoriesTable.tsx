import type { Category } from "../types";

interface Props {
  categories: Category[];
  role: "ADMIN" | "EMPLOYEE";
  onEdit?: (item: Category) => void;
  onDelete?: (id: number) => void;
}

export const CategoriesTable = ({ categories, role, onEdit, onDelete }: Props) => {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow">
      <table className="w-full">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-4">ID</th>
            <th className="p-4">Nombre</th>
            <th className="p-4">Descripción</th>
            <th className="p-4">Padre</th>
            <th className="p-4">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((item) => (
            <tr key={item.id} className="border-t hover:bg-gray-50">
              <td className="p-4">{item.id}</td>
              <td className="p-4 font-medium">{item.nombre}</td>
              <td className="p-4 text-gray-500">{item.descripcion ?? "—"}</td>
              <td className="p-4 text-gray-500">
                {item.parent_id
                  ? categories.find((c) => c.id === item.parent_id)?.nombre ?? `#${item.parent_id}`
                  : "—"}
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
