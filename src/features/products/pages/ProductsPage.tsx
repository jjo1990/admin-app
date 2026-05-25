import { useState } from "react";
import { ProductsTable } from "../components/ProductsTable";
import { ProductForm } from "../components/ProductForm";
import { Modal } from "../../../shared/components/Modal";
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from "../hooks/useProducts";
import { useAuthStore } from "../../../store/useAuthStore";
import type { Product } from "../types";

export const ProductsPage = () => {
  const { data: products, isLoading } = useProducts();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();
  const { user } = useAuthStore();
  const role = user?.roles.includes("ADMIN") ? "ADMIN" : "EMPLOYEE";

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleCreate = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de eliminar este producto?")) {
      await deleteMutation.mutateAsync(id);
    }
  };

  const handleSubmit = async (data: Record<string, unknown>) => {
    if (editingProduct) {
      await updateMutation.mutateAsync({ id: editingProduct.id, data });
    } else {
      await createMutation.mutateAsync(data as any);
    }
    setModalOpen(false);
    setEditingProduct(null);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-gray-400">Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Productos</h1>

        {role === "ADMIN" && (
          <button
            onClick={handleCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl"
          >
            Nuevo Producto
          </button>
        )}
      </div>

      <ProductsTable
        products={products ?? []}
        role={role}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        open={modalOpen}
        title={editingProduct ? "Editar producto" : "Nuevo producto"}
        onClose={() => { setModalOpen(false); setEditingProduct(null); }}
      >
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditingProduct(null); }}
          loading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  );
};
