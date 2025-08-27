import { Component, OnInit } from '@angular/core';
import { TransporteService } from '../../Services/transporte.service';
import { RouterModule } from '@angular/router';

import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-lugares-xunidad-traffic',
  imports: [NgFor, NgIf, RouterModule],
  templateUrl: './lugares-xunidad-traffic.component.html',
  styleUrl: './lugares-xunidad-traffic.component.css',
})
export class LugaresXUnidadTrafficComponent implements OnInit {
  lugarXUnidad: any;
  unidad: any;
  lugaresUnidadesTotal: any;
  lugaresDisponibles: any;
  constructor(private transporteService: TransporteService) {}

  ngOnInit(): void {
    this.transporteService.getAsientosUnidadesTraffics().subscribe({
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
