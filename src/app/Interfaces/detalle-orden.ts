export interface DetalleOrden {
  id: number;
  cantidad: number;
  precio: number;
  idOrdenCompra: number;
  idProducto: number;
  estado: boolean;
}
