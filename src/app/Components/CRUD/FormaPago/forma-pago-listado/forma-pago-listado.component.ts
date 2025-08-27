import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { FormaPagoService } from '../../../../Services/forma-pago.service';
import { FormaPago } from '../../../../Interfaces/forma-pago';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormaPagoEliminarComponent } from '../forma-pago-eliminar/forma-pago-eliminar.component';

@Component({
  selector: 'app-forma-pago-listado',
  imports: [NgFor, RouterModule, FormaPagoEliminarComponent],
  templateUrl: './forma-pago-listado.component.html',
  styleUrl: './forma-pago-listado.component.css',
})
export class FormaPagoListadoComponent {
  private suscripcion = new Subscription();
  listadoFormasPago: FormaPago[] = [];
  constructor(private formaPagoService: FormaPagoService) {}

  ngOnInit() {
    this.actualizarListado();
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  actualizarListado() {
    this.suscripcion.add(
      this.formaPagoService.getFormasPago().subscribe({
        next: (res: any) => {
          console.log('res', res);
          this.listadoFormasPago = res;
        },
        error: () => {},
      })
    );
  }
}
