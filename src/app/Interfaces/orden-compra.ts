export interface OrdenCompra {
  id: number;
  fechaRegistro: Date;
  idEstadoOrden: number;
  idFormaEnvio: number;
  idFormaPago: number;
  total: number;
  idTienda: number;
}
