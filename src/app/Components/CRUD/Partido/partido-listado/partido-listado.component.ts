import { Component } from '@angular/core';
import { Partido } from '../../../../Interfaces/partido';
import { PartidoService } from '../../../../Services/partido.service';
import { Subscription } from 'rxjs';
import { NgFor } from '@angular/common';
import { PartidoEliminarComponent } from '../partido-eliminar/partido-eliminar.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-partido-listado',
  imports: [NgFor, PartidoEliminarComponent, RouterModule],
  templateUrl: './partido-listado.component.html',
  styleUrl: './partido-listado.component.css',
})
export class PartidoListadoComponent {
  private suscripcion = new Subscription();
  listadoPartidos: Partido[] = [];
  constructor(private ps: PartidoService) {}

  ngOnInit() {
    this.actualizarListado();
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  actualizarListado() {
    this.suscripcion.add(
      this.ps.getPartidos().subscribe({
        next: (res: any) => {
          console.log('res', res);
          this.listadoPartidos = res;
        },
        error: () => {},
      })
    );
  }
}
