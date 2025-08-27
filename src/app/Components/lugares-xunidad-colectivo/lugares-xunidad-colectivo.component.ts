import { Component } from '@angular/core';
import { TransporteService } from '../../Services/transporte.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-lugares-xunidad-colectivo',
  imports: [NgFor, NgIf],
  templateUrl: './lugares-xunidad-colectivo.component.html',
  styleUrl: './lugares-xunidad-colectivo.component.css',
})
export class LugaresXUnidadColectivoComponent {
  lugarXUnidad: any;
  unidad: any;
  lugaresUnidadesTotal: any;
  lugaresDisponibles: any;
  constructor(private transporteService: TransporteService) {}

  ngOnInit(): void {
    this.transporteService.getAsientosUnidadesColectivos().subscribe({
      next: (a: any) => {
        console.log(a.resultado);

        this.lugaresUnidadesTotal = a.resultado;

        a.resultado.forEach((lugar: any) => {
          console.log('lugar', lugar);

          this.lugarXUnidad = lugar.cantidadAsientos;
          this.unidad = lugar.unidad;
          this.lugaresDisponibles = lugar.disponibles;
        });
      },
      error: () => {},
    });
  }
}
