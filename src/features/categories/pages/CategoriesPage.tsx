import { useState } from "react";
import { CategoriesTable } from "../components/CategoriesTable";
import { CategoryForm } from "../components/CategoryForm";
import { Modal } from "../../../shared/components/Modal";
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from "../hooks/useCategories";
import { useAuthStore } from "../../../store/useAuthStore";
import type { Category } from "../types";

export const CategoriesPage = () => {
  const { data: categories, isLoading } = useCategories();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();
  const { user } = useAuthStore();
  const role = user?.roles.includes("ADMIN") ? "ADMIN" : "EMPLOYEE";

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const handleCreate = () => { setEditing(null); setModalOpen(true); };
  const handleEdit = (item: Category) => { setEditing(item); setModalOpen(true); };
  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de eliminar esta categoría?")) {
      await deleteMutation.mutateAsync(id);
    }
  };

  const handleSubmit = async (data: Record<string, unknown>) => {
    if (editing) {
      await updateMutation.mutateAsync({ id: editing.id, data });
    } else {
      await createMutation.mutateAsync(data as any);
    }
    setModalOpen(false);
    setEditing(null);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-gray-400">Cargando categorías...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Categorías</h1>
        {role === "ADMIN" && (
          <button onClick={handleCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl">
            Nueva Categoría
          </button>
        )}
      </div>

      <CategoriesTable
        categories={categories ?? []}
        role={role}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        open={modalOpen}
        title={editing ? "Editar categoría" : "Nueva categoría"}
        onClose={() => { setModalOpen(false); setEditing(null); }}
      >
        <CategoryForm
          category={editing}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditing(null); }}
          loading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  );
};
