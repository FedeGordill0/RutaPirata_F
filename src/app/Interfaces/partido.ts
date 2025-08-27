export interface Partido {
  id: number;
  equipoLocal: string;
  equipoVisitante: string;
  fecha: Date;
  ubicacion: string;
  torneo: string;
  resultado: string;
  estado: boolean;
}
