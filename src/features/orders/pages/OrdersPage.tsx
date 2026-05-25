import { OrdersTable } from "../components/OrdersTable";
import { useOrders } from "../hooks/useOrders";
import { useAuthStore } from "../../../store/useAuthStore";

export const OrdersPage = () => {
  const { data: orders, isLoading } = useOrders();
  const { user } = useAuthStore();
  const role = user?.roles.includes("ADMIN") ? "ADMIN" : "EMPLOYEE";

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-gray-400">Cargando pedidos...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Pedidos</h1>

        {role === "ADMIN" && (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl">
            Nuevo Pedido
          </button>
        )}
      </div>

      <OrdersTable orders={orders ?? []} role={role} />
    </div>
  );
};
