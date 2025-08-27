import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import Swal from 'sweetalert2';
import {
  MercadoPagoService,
  PagoStatusResponse,
} from '../../../Services/mercado-pago.service';
import { TicketService } from '../../../Services/ticket.service';

@Component({
  selector: 'app-pago-exitoso',
  template: `<h2>Procesando pago...</h2>`,
})
export class PagoExitosoComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private mpService: MercadoPagoService,
    private ticketService: TicketService
  ) {}

  ngOnInit(): void {
    const paymentId = this.route.snapshot.queryParamMap.get('payment_id');
    const externalReference =
      this.route.snapshot.queryParamMap.get('external_reference');

    if (!externalReference) {
      Swal.fire('Error', 'No se encontró referencia de pago', 'error');
      this.router.navigate(['/dashboard']);
      return;
    }

    // Validar pago con backend
    this.mpService.validarPago(undefined, externalReference).subscribe({
      next: (res: PagoStatusResponse) => {
        if (res.approved) {
          // Actualizar estado del ticket en el backend
          this.ticketService
            .actualizarEstadoTicket(externalReference, 2) // 2 = pagado
            .subscribe({
              next: () => {
                Swal.fire(
                  '¡Pago aprobado!',
                  'Gracias por su compra',
                  'success'
                );
                this.router.navigate(['/dashboard']);
              },
              error: () => {
                Swal.fire(
                  'Error',
                  'No se pudo actualizar el estado del ticket',
                  'error'
                );
                this.router.navigate(['/dashboard']);
              },
            });
        } else {
          Swal.fire('Pago pendiente o rechazado', '', 'warning');
          this.router.navigate(['/dashboard']);
        }
      },
      error: () => {
        // Swal.fire('Error', 'No se pudo validar el pago', 'error');
        this.router.navigate(['/dashboard']);
      },
    });
  }
}
