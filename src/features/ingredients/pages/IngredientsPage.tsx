import { useState } from "react";
import { IngredientsTable } from "../components/IngredientsTable";
import { IngredientForm } from "../components/IngredientForm";
import { Modal } from "../../../shared/components/Modal";
import { useIngredients, useCreateIngredient, useUpdateIngredient, useDeleteIngredient } from "../hooks/useIngredients";
import { useAuthStore } from "../../../store/useAuthStore";
import type { Ingredient } from "../types";

export const IngredientsPage = () => {
  const { data: ingredients, isLoading } = useIngredients();
  const createMutation = useCreateIngredient();
  const updateMutation = useUpdateIngredient();
  const deleteMutation = useDeleteIngredient();
  const { user } = useAuthStore();
  const role = user?.roles.includes("ADMIN") ? "ADMIN" : "EMPLOYEE";

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Ingredient | null>(null);

  const handleCreate = () => { setEditing(null); setModalOpen(true); };
  const handleEdit = (item: Ingredient) => { setEditing(item); setModalOpen(true); };
  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de eliminar este ingrediente?")) {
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
        <p className="text-gray-400">Cargando ingredientes...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Ingredientes</h1>
        {role === "ADMIN" && (
          <button onClick={handleCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl">
            Nuevo Ingrediente
          </button>
        )}
      </div>

      <IngredientsTable
        ingredients={ingredients ?? []}
        role={role}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        open={modalOpen}
        title={editing ? "Editar ingrediente" : "Nuevo ingrediente"}
        onClose={() => { setModalOpen(false); setEditing(null); }}
      >
        <IngredientForm
          ingredient={editing}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditing(null); }}
          loading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  );
};
