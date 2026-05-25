export interface DetallePedido {
  id: number;
  producto_id: number;
  producto_nombre: string;
  precio_unitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Order {
  id: number;
  usuario_id: number;
  total: number;
  estado: string;
  forma_pago: string;
  notas: string | null;
  created_at: string;
  detalles: DetallePedido[];
}
