export interface DetalleTicket {
  id: number;
  idTicket: number;
  idTransporte: number;
  precio: number;
  total: number;
  cantidad: number;
  idAsiento: number;
  idPartido: number;
  dni: string;
  grupoSanguineo: string;
  idEntrada: number;
  idTipoEntrada: number;
}
// tipoEntrada
// precio entrada en la bd,
// boleto o boleto + entrada => si es entrada, entrada popular o platea
