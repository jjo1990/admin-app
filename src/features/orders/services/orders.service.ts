import { api } from "../../../api/axios";
import type { Order } from "../types";

export const getOrders = async (): Promise<Order[]> => {
  const { data } = await api.get<Order[]>("/pedidos/");
  return data;
};

export const updateOrderStatus = async (
  pedidoId: number,
  nuevoEstado: string
): Promise<Order> => {
  const { data } = await api.patch<Order>(`/pedidos/${pedidoId}/estado`, {
    nuevo_estado: nuevoEstado,
  });
  return data;
};
