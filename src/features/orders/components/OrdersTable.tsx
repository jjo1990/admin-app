import { useUpdateOrderStatus } from "../hooks/useOrders";
import type { Order } from "../types";

interface Props {
  orders: Order[];
  role: "ADMIN" | "EMPLOYEE";
}

const STATE_MACHINE: Record<string, string> = {
  PENDIENTE: "CONFIRMADO",
  CONFIRMADO: "EN_PREP",
  EN_PREP: "EN_CAMINO",
  EN_CAMINO: "ENTREGADO",
};

// Estados desde los que se puede cancelar
const CANCELABLE = ["PENDIENTE", "CONFIRMADO"];

const STATUS_COLORS: Record<string, string> = {
  PENDIENTE: "bg-yellow-100 text-yellow-700",
  CONFIRMADO: "bg-blue-100 text-blue-700",
  EN_PREP: "bg-purple-100 text-purple-700",
  EN_CAMINO: "bg-orange-100 text-orange-700",
  ENTREGADO: "bg-green-100 text-green-700",
  CANCELADO: "bg-red-100 text-red-700",
};

export const OrdersTable = ({ orders, role }: Props) => {
  const updateStatus = useUpdateOrderStatus();

  const handleNextStatus = (orderId: number, currentStatus: string) => {
    const nextEstado = STATE_MACHINE[currentStatus];
    if (!nextEstado) return;

    updateStatus.mutate({ pedidoId: orderId, nuevoEstado: nextEstado });
  };

  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow">
      <table className="w-full">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-4">Pedido</th>
            <th className="p-4">Cliente</th>
            <th className="p-4">Total</th>
            <th className="p-4">Estado</th>
            <th className="p-4">Pago</th>
            <th className="p-4">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => {
            const nextEstado = STATE_MACHINE[order.estado];

            return (
              <tr key={order.id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium">#{order.id}</td>

                <td className="p-4">Usuario #{order.usuario_id}</td>

                <td className="p-4">${order.total}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      STATUS_COLORS[order.estado] ??
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {order.estado}
                  </span>
                </td>

                <td className="p-4">{order.forma_pago}</td>

                <td className="p-4">
                  {role === "ADMIN" ? (
                    <div className="flex gap-2">
                      {nextEstado && (
                        <button
                          onClick={() =>
                            handleNextStatus(order.id, order.estado)
                          }
                          disabled={updateStatus.isPending}
                          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-3 py-1 rounded-lg text-sm"
                        >
                          {updateStatus.isPending
                            ? "..."
                            : `→ ${nextEstado}`}
                        </button>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400">Solo lectura</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
