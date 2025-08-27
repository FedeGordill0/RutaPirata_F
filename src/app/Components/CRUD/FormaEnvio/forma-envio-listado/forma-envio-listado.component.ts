import { NgFor } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { FormaEnvioService } from '../../../../Services/forma-envio.service';
import { FormasEnvio } from '../../../../Interfaces/formas-envio';
import { FormaEnvioEliminarComponent } from '../forma-envio-eliminar/forma-envio-eliminar.component';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-forma-envio-listado',
  imports: [NgFor, FormaEnvioEliminarComponent, RouterModule],
  templateUrl: './forma-envio-listado.component.html',
  styleUrl: './forma-envio-listado.component.css',
})
export class FormaEnvioListadoComponent implements OnInit, OnDestroy {
  private suscripcion = new Subscription();
  listadoFormasEnvio: FormasEnvio[] = [];
  constructor(private formaEnvioService: FormaEnvioService) {}

  ngOnInit() {
    this.actualizarListado();
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  actualizarListado() {
    this.suscripcion.add(
      this.formaEnvioService.getFormaEnvios().subscribe({
        next: (res) => {
          console.log('res', res);
          this.listadoFormasEnvio = res;
        },
        error: () => {},
      })
    );
  }
}
