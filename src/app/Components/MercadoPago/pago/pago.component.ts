// import { Component, AfterViewInit } from '@angular/core';
// import {
//   MercadoPagoService,
//   PreferenciaRequest,
// } from '../../../Services/mercado-pago.service';

// declare var MercadoPago: any;

// @Component({
//   selector: 'app-pago',
//   standalone: true,
//   template: `<div id="wallet_container"></div>
//     <button (click)="pagar()">Pagar</button>`,
// })
// export class PagoComponent implements AfterViewInit {
//   constructor(private mpService: MercadoPagoService) {}

//   ngAfterViewInit() {
//     // Se puede usar para cargar SDK dinámicamente si quieres
//   }

//   // pagar() {
//   //   const req: PreferenciaRequest = {
//   //     title: 'Producto de prueba',
//   //     quantity: 1,
//   //     price: 100,
//   //   };

//   //   // Llamamos al backend para generar la preferencia
//   //   this.mpService.crearPreferencia(req).subscribe((response: any) => {
//   //     const mp = new MercadoPago('TEST-b900bea8-3d09-485b-955d-7ab2d6551ac0', {
//   //       locale: 'es-AR',
//   //     });

//   //     mp.bricks().create('wallet', 'wallet_container', {
//   //       initialization: { preferenceId: response.id },
//   //     });

//   //     // Alternativa: redirigir directamente al checkout
//   //     // window.location.href = response.init_point;
//   //   });
//   // }
// }
