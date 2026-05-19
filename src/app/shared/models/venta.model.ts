export interface DetalleVenta {
  productoId: number;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  id: number;
  clienteId: number;
  nombreCliente: string;
  fecha: Date;
  detalles: DetalleVenta[];
  total: number;
}
