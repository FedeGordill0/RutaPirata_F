// import Swal from 'sweetalert2';
// import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
// import {
//   FormBuilder,
//   Validators,
//   FormsModule,
//   ReactiveFormsModule,
// } from '@angular/forms';
// import { MatInputModule } from '@angular/material/input';
// import { MatRadioModule } from '@angular/material/radio';
// import { MatButtonModule } from '@angular/material/button';
// import { MatCardModule } from '@angular/material/card';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatStepper, MatStepperModule } from '@angular/material/stepper';
// import { MatSelectModule } from '@angular/material/select';
// import { CurrencyPipe, NgFor, NgIf, DecimalPipe } from '@angular/common';
// import { TransporteService } from '../../Services/transporte.service';
// import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { HttpClient } from '@angular/common/http';
// import { ProductoXTiendaService } from '../../Services/producto-xtienda.service';
// import {
//   ChangeDetectionStrategy,
//   Component,
//   inject,
//   computed,
//   signal,
// } from '@angular/core';
// import { MatCheckboxModule } from '@angular/material/checkbox';
// import { DetalleOrden } from '../../Interfaces/detalle-orden';
// import { FormaEnvioService } from '../../Services/forma-envio.service';
// import { FormaPagoService } from '../../Services/forma-pago.service';
// @Component({
//   selector: 'app-proceso-orden-compra',
//   standalone: true,
//   imports: [
//     MatButtonModule,
//     MatStepperModule,
//     FormsModule,
//     MatRadioModule,
//     NgFor,
//     ReactiveFormsModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatSelectModule,
//     RouterModule,
//     MatCardModule,
//     MatCheckboxModule,
//   ],
//   templateUrl: './proceso-orden-compra.component.html',
//   styleUrl: './proceso-orden-compra.component.css',
// })
// export class ProcesoOrdenCompraComponent {
//   private _formBuilder = inject(FormBuilder);
//   productos: any[] = [];
//   selectedProductos: any[] = [];
//   total: number = 0;

//   cantidadProductoForm = this._formBuilder.group({
//     cantidad: ['', Validators.required],
//   });
//   mediosForm = this._formBuilder.group({
//     formaEnvioControl: ['', Validators.required],
//     formaPagoControl: ['', Validators.required],
//   });
//   ordenCompra: any;
//   tiendaID: any;
//   listadoFormasEnvio: any;
//   listadoFormasPago: any;
//   obtenerIDFormaEnvio: any;
//   formaEnvioID: any;
//   obtenerIDFormaPago: any;
//   formaPagoID: any;

//   generarCompraForm;
//   constructor(
//     private route: ActivatedRoute,
//     private http: HttpClient,
//     private productosTiendaService: ProductoXTiendaService,
//     private formaEnvioService: FormaEnvioService,
//     private formaPagoService: FormaPagoService,
//     private _snack: MatSnackBar // si decides usarlo
//   ) {}

//   ngOnInit() {
//     this.tiendaID = Number(this.route.snapshot.paramMap.get('id'));

//     this.productosTiendaService.getProductosPorTienda(this.tiendaID).subscribe({
//       next: (p: any) => {
//         console.log('p', p);

//         this.productos = p;
//       },
//       error: (err) => {
//         console.error('Error al obtener productos:', err);
//       },
//     });

//     this.formaEnvioService.getFormaEnvios().subscribe({
//       next: (res: any) => {
//         this.listadoFormasEnvio = res;

//         this.obtenerIDFormaEnvio = res.forEach((f: any) => {
//           console.log('ffff', f.id);
//           this.formaEnvioID = f.id;
//         });
//       },
//       error: () => {},
//     });
//     this.formaPagoService.getFormasPago().subscribe({
//       next: (res: any) => {
//         this.listadoFormasPago = res;

//         this.obtenerIDFormaPago = res.forEach((f: any) => {
//           console.log('ffff', f.id);
//           this.formaPagoID = f.id;
//         });
//       },
//       error: () => {},
//     });
//   }

//   selectChkProducto(producto: any) {
//     producto.isSelected = !producto.isSelected;

//     if (producto.isSelected) {
//       this.selectedProductos = [producto.idProducto];
//     }
//     console.log(' selectChkProductoselectedProductos', this.selectedProductos);
//     this.updateSelectedProductos();
//   }
//   updateSelectedProductos() {
//     this.selectedProductos = this.productos.filter(
//       (producto) => producto.isSelected
//     );
//     console.log('updateSelectedProductos', this.selectedProductos);

//     for (const iterator of this.selectedProductos) {
//       console.log('updateSelectedProductoscate', iterator.precio);
//     }
//     this.calcularTotal();
//   }

//   calcularTotal() {
//     const total = this.selectedProductos.reduce(
//       (acc, producto: any) => acc + producto.precio * producto.cantidad,
//       0
//     );
//     console.log('total', total);

//     // const total2 = total + this.precioFormaEnvio;
//     // this.totalFP = total2 + (total2 * this.precioFormaPago) / 100;
//     // console.log('this.totalFP', this.totalFP);
//     // this.thirdFormGroup.get('totalCompra')?.setValue(this.totalFP);
//     // this.thirdFormGroup
//     //   .get('productosSeleccionados')
//     //   ?.s etValue(this.selectedProductos);
//   }
//   generarOrden() {
//     this.ordenCompra = {};
//     this.ordenCompra.fechaRegistro = Date();
//     const idFormaEnvio = this.formaEnvioID;
//     const idFormaPago = this.formaPagoID;
//     const idTienda = this.tiendaID;
//     this.ordenCompra.idFormaEnvio = idFormaEnvio;
//     this.ordenCompra.idFormaPago = idFormaPago;
//     this.ordenCompra.idTienda = idTienda;
//     // console.log('ordenCompra', this.ordenCompra);

//     this.ordenCompraService.postOrdenCompra(this.ordenCompra).subscribe({
//       next: (or: any) => {
//         console.log('or', or);
//         console.log('or', or.resultado.idOrdenCompra);

//         this.detalleOrden = {};
//         console.log('selectedProductos', this.selectedProductos);
//         this.selectedProductos.forEach((productoSeleccionado: any) => {
//           const detalleOrden: any = {
//             cantidad: productoSeleccionado.cantidad,
//             precio: productoSeleccionado.precio,
//             idOrdenCompra: or.resultado.idOrdenCompra,
//             idProducto: productoSeleccionado.idProducto,
//           };

//           this.detalleOrdenService
//             .postDetalleOrden(detalleOrden)
//             .subscribe((detalleCreado: any) => {
//               console.log(
//                 'Detalle de orden de compra creado para producto',
//                 detalleCreado
//               );
//             });
//         });
//         this.router.navigate(['dashboard']);

//         if (this.ordenCompra.idFormaPago === 3) {
//           this.mercadoPago();
//         }
//         this.enviarEmail();
//         this.openSnackBarSuccess();
//       },
//       error: () => {
//         alert('ERROR ordenCompraService.postOrdenCompra');
//       },
//     });
//   }
// }
