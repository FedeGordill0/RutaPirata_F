export interface Ticket {
  id: number;
  idFormasPago: number;
  fechaEmision: Date;
  idUsuario: number;
  total: number;
  precioUnitario: number;
  idEstado: number;
  detalleTickets: any;
  emailUsuario: any;
  externalReference: any;
}
