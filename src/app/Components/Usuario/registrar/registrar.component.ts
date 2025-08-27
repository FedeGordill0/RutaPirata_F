import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { UsuarioService } from '../../../Services/usuario.service';
import { JwtAuth } from '../../../Interfaces/jwt-auth';
import { Login } from '../../../Interfaces/login';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Usuario } from '../../../Interfaces/usuario';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { NgFor } from '@angular/common';
import {
  MercadoPagoService,
  PreferenciaRequest,
} from '../../../Services/mercado-pago.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-registrar',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatSelectModule,
  ],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.css',
})
export class RegistrarComponent {
  private suscripcion = new Subscription();
  formulario: FormGroup;
  usuario: any;
  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  trimestral = 8500;
  semestral = 17300;
  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router,
    private mpService: MercadoPagoService
  ) {
    this.formulario = this.fb.group({
      nombre: [''],
      clave: [''],
      dni: [''],
      email: [''],
      // grupoSanguineo: ['', Validators.required],
    });
  }

  // registrar() {
  //   const emailUsuario = this.formularioEmail.value.email;
  //   const unidadSeleccionada = this.unidadForm.value.unidadSeleccionada;
  //   const cantidadSolicitada = Number(
  //     this.cantidadPersonasForm.value.cantidadPersonas
  //   );
  //   const precioUnitario = Number(this.precioBoletoTransporte);

  //   // 1️⃣ Verificar disponibilidad de asientos
  //   this.transporteService
  //     .getAsientosDisponibles(unidadSeleccionada?.transporteId)
  //     .subscribe({
  //       next: (res) => {
  //         const disponibles = res.disponibles;
  //         if (cantidadSolicitada > disponibles) {
  //           Swal.fire({
  //             icon: 'error',
  //             title: 'Asientos insuficientes',
  //             text: `Solo quedan ${disponibles} asientos disponibles.`,
  //           });
  //           return;
  //         }

  //         // Calcular total

  //         // 2️⃣ Crear ticket en el backend
  //         const usuarioPayload = {
  //           idUsuario: 1, // ajusta según tu lógica de usuario
  //           fechaEmision: new Date(),
  //           idEstado: 1, // pendiente de pago
  //           total: this.montoTotalTodo,
  //           precioUnitario: precioUnitario,
  //           emailUsuario: emailUsuario ?? '',
  //           externalReference: `REF_${new Date().getTime()}`,
  //         };

  //         this.ticketService.postTicket(ticketPayload).subscribe({
  //           next: (ticketCreado: any) => {
  //             const ticketId = ticketCreado.resultado.id;

  //             // 3️⃣ Crear detalles de cada pasajero
  //             const detalles: any[] = [];
  //             for (let i = 0; i < cantidadSolicitada; i++) {
  //               const pasajeroForm = this.pasajerosFormArray.at(i);
  //               detalles.push({
  //                 idTicket: ticketId,
  //                 idTransporte: unidadSeleccionada?.transporteId,
  //                 precio: precioUnitario,
  //                 total: precioUnitario,
  //                 cantidad: 1,
  //                 idAsiento: 10, // Ajustar según tu lógica
  //                 idPartido: this.partidoForm.value.partido?.id,
  //                 grupoSanguineo: pasajeroForm.get('grupoSanguineo')?.value,
  //                 dni: pasajeroForm.get('dni')?.value,
  //                 idEntrada: this.entradaSeleccionada?.id,
  //                 idTipoEntrada: this.tipoEntradaSeleccionada?.id,
  //               });
  //             }

  //             // 4️⃣ Guardar detalles y subir archivos si existen
  //             detalles.forEach((detalle, i) => {
  //               this.detalleTicketService.postDetalleTicket(detalle).subscribe({
  //                 next: (detalleCreado: any) => {
  //                   console.log('detalleCreado', detalleCreado);

  //                   const archivos: File[] =
  //                     this.pasajerosFormArray.at(i)?.get('archivos')?.value ||
  //                     [];
  //                   if (archivos.length > 0) {
  //                     this.crearDetalleYSubirArchivos(
  //                       detalleCreado.resultado.id,
  //                       archivos
  //                     );
  //                   }
  //                 },
  //                 error: (err) => console.error('Error al crear detalle', err),
  //               });
  //             });

  //             // 5️⃣ Preparar datos para MercadoPago
  //             const mpRequest: PreferenciaRequest = {
  //               title: `Ticket #${ticketId}`,
  //               quantity: 1,
  //               price: this.precioBoletoTransporte,
  //               external_reference: ticketId.toString(),
  //             };

  //             // 6️⃣ Crear preferencia en MercadoPago
  //             this.mpService.crearPreferencia(mpRequest).subscribe({
  //               next: (pref) => {
  //                 // 7️⃣ Redirigir al checkout
  //                 // this.mpService.redirectToCheckout(pref.init_point);
  //                 const redirectUrl = `${pref.init_point}&external_reference=${ticketPayload.externalReference}`;
  //                 window.location.href = redirectUrl;
  //               },
  //               error: (err) => {
  //                 console.error('Error al crear preferencia de pago:', err);
  //                 Swal.fire('Error', 'No se pudo iniciar el pago', 'error');
  //               },
  //             });

  //             // 8️⃣ Enviar email de confirmación
  //             this.enviarEmail();

  //             // 9️⃣ Mostrar SnackBar de éxito
  //             // this.openSnackBar();
  //           },
  //           error: (err) => {
  //             console.error('Error al crear ticket:', err);
  //             Swal.fire('Error', 'No se pudo finalizar la compra', 'error');
  //           },
  //         });
  //       },
  //       error: (err) => {
  //         console.error('Error al verificar disponibilidad de asientos:', err);
  //         Swal.fire(
  //           'Error',
  //           'No se pudo verificar disponibilidad de asientos',
  //           'error'
  //         );
  //       },
  //     });
  // }
  pagarConMercadoPago(price: number, title: string, externalReference: string) {
    const mpRequest: PreferenciaRequest = {
      title,
      quantity: 1,
      price,
      external_reference: externalReference,
    };

    this.mpService.crearPreferencia(mpRequest).subscribe({
      next: (pref) => {
        // Redirige directamente al checkout
        window.location.href = pref.init_point;
      },
      error: (err) => {
        console.error('Error al crear preferencia de pago:', err);
        Swal.fire('Error', 'No se pudo iniciar el pago', 'error');
      },
    });
  }

  registrar() {
    const usuarioForm: any = {
      nombre: this.formulario.value.nombre,
      clave: this.formulario.value.clave,
      dni: this.formulario.value.dni,
      email: this.formulario.value.email,
      // grupoSanguineo: this.formulario.value.grupoSanguineo,
      idRol: 2,
    };

    if (
      this.formulario.value.nombre === '' ||
      this.formulario.value.clave === '' ||
      this.formulario.value.dni === '' ||
      // this.formulario.value.grupoSanguineo === '' ||
      this.formulario.value.email === ''
    ) {
      this.openSnackBarLogin();
    }

    this.usuario = usuarioForm;
    this.suscripcion.add(
      this.usuarioService.registrarUsuario(this.usuario).subscribe({
        next: (user: any) => {
          console.log(user);

          this.openSnackBar();

          // Llamada a MercadoPago directamente
          const precio = this.trimestral; // ajusta según tu caso
          const titulo = `Registro de ${usuarioForm.nombre}`;
          const referencia = `REG_${user.id}_${new Date().getTime()}`;

          this.pagarConMercadoPago(precio, titulo, referencia);

          // this.timeoutId = setTimeout(() => {
          //   this.router.navigate(['/login']);
          // }, 2000);
        },
        error: (err: any) => {
          if (
            err.status === 400 &&
            typeof err.error === 'object' &&
            Object.values(err.error)
              .flat()
              .some(
                (val: any) => typeof val === 'string' && val.includes('existe')
              )
          ) {
            this.openSnackBaropenSnackBarRegistro();
          }
        },
      })
    );
  }

  timeoutId: any;
  _snackBar = inject(MatSnackBar);

  openSnackBar() {
    this._snackBar.open('Usuario creado correctamente', '', {
      duration: 2000,
    });
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }
  openSnackBarLogin() {
    this._snackBar.open('Los campos son obligatorios', '', {
      duration: 2000,
    });
  }
  openSnackBaropenSnackBarRegistro() {
    this._snackBar.open('Este usuario ya existe', '', {
      duration: 2000,
    });
  }
}
