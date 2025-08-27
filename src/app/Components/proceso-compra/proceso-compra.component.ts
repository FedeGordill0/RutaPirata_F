import Swal from 'sweetalert2';
import emailjs from '@emailjs/browser';
import {
  Component,
  HostListener,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormArray,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatSelectModule } from '@angular/material/select';
import { FormaPago } from '../../Interfaces/forma-pago';
import { FormaPagoService } from '../../Services/forma-pago.service';
import { Subscription } from 'rxjs';
import { NgFor, NgIf, formatDate } from '@angular/common';
import { TransporteService } from '../../Services/transporte.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PartidoService } from '../../Services/partido.service';
import { Partido } from '../../Interfaces/partido';
import { Transporte } from '../../Interfaces/transporte';
import { TicketService } from '../../Services/ticket.service';
import { DetalleTicketService } from '../../Services/detalle-ticket.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ArchivosAdjuntosService } from '../../Services/archivos-adjuntos.service';
import { HttpClient } from '@angular/common/http';
import { loadMercadoPago } from '@mercadopago/sdk-js';
import {
  MercadoPagoService,
  PreferenciaRequest,
} from '../../Services/mercado-pago.service';
import { EntradaService } from '../../Services/entrada.service';
import { Entrada } from '../../Interfaces/entrada';
import { TipoEntrada } from '../../Interfaces/tipo-entrada';
import { EsperaComponent } from '../EsperaQueue/espera/espera.component';
import { QueueResponse, QueueService } from '../../Services/queue.service';

@Component({
  selector: 'app-proceso-compra',
  imports: [
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    MatRadioModule,
    NgFor,
    NgIf,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    RouterModule,
    MatCheckboxModule,
    MatCardModule,
  ],
  templateUrl: './proceso-compra.component.html',
  styleUrl: './proceso-compra.component.css',
})
export class ProcesoCompraComponent implements OnInit, OnDestroy {
  private suscripcion = new Subscription();
  private _formBuilder = inject(FormBuilder);
  entradaForm = this._formBuilder.group({
    entrada: this._formBuilder.control<Entrada | null>(
      null,
      Validators.required
    ),
  });
  tipoEntradaForm = this._formBuilder.group({
    tipoEntrada: this._formBuilder.control<TipoEntrada | null>(
      { value: null, disabled: true }, // 👈 inicializado deshabilitado
      Validators.required
    ),
  });

  partidoForm = this._formBuilder.group({
    partido: this._formBuilder.control<Partido | null>(
      null,
      Validators.required
    ),
  });
  tipoTransporteForm = this._formBuilder.group({
    tipoTransporte: ['', Validators.required],
  });
  formaPagoForm = this._formBuilder.group({
    formaPago: this._formBuilder.control<FormaPago | null>(
      null,
      Validators.required
    ),
  });
  unidadForm = this._formBuilder.group({
    unidadSeleccionada: this._formBuilder.control<Transporte | null>(
      null,
      Validators.required
    ),
  });
  cantidadPersonasForm = this._formBuilder.group({
    cantidadPersonas: ['', Validators.required],
  });
  isEditable = false;
  value: any;
  viewValue: any;
  lugarXUnidad: any;
  unidad: any;
  lugaresUnidadesTotal: any;
  lugaresDisponibles: any;
  formasPago: any[] = [];
  listadoPartidos: any[] = [];
  listadoTiposTransportes: any[] = [];
  partidoSeleccionado: any;
  transporteSeleccionado: any;
  formaPagoSeleccionada: any;
  entradaSeleccionada: any;
  tipoEntradaSeleccionada: any;
  unidadTransporteSeleccionada: any;
  precioBase: number = 40000;
  costoTotal: number = this.precioBase;
  precioBoleto: any;
  cantidadPersonas: any;
  montoTotalTodo: any;
  _snackBar = inject(MatSnackBar);
  @ViewChild('stepper') stepper!: MatStepper;
  pasajerosFormArray = this._formBuilder.array([]);
  formularioCompleto = this._formBuilder.group({
    pasajerosFormArray: this.pasajerosFormArray,
  });
  usuarioSuscripto = localStorage.getItem('suscripto');
  email = localStorage.getItem('email') || '';
  formularioEmail = this._formBuilder.group({
    email: ['', Validators.required],
  });
  imagen = `${window.location.origin}/assets/logo.png`;
  montoSuscripcion: any;
  monto2000: number = 2000;
  monto10000: number = 10000;
  totalMontoMercadoPago: number = 0;
  compraId!: string;
  ticketCreado: any;
  entrada: any;
  tipoEntrada: any;
  precioBoletoTransporte: any;
  precioTipoEntrada: any;
  vistaCelular = false;

  unidadNombres: Record<number, string> = {
    1: 'FILIAL',
    2: 'Piratas celestes',
    3: 'HDB',
    4: 'Test',
  };

  constructor(
    private formaPagoService: FormaPagoService,
    private transporteService: TransporteService,
    private partidoService: PartidoService,
    private ticketService: TicketService,
    private detalleTicketService: DetalleTicketService,
    private router: Router,
    private adjuntoService: ArchivosAdjuntosService,
    private http: HttpClient,
    private route: ActivatedRoute,
    private mpService: MercadoPagoService,
    private eService: EntradaService,
    private queueService: QueueService
  ) {}
  ngOnInit(): void {
    if (
      !this.queueService.getStatus() ||
      this.queueService.getStatus() !== 'Active'
    ) {
      this.queueService.startCheckingStatus((res) => {
        console.log('Estado de la cola:', res.status);
        // acá podés forzar cambios en la UI si querés
      });
    }
    this.validarResolucion();

    this.suscripcion.add(
      this.eService.getEntradas().subscribe({
        next: (e: Entrada[]) => {
          this.entrada = e.map((f) => ({
            value: f,
            viewValue: f.nombre,
          }));
        },
        error: () => {
          console.error('Error al obtener formas de pago');
        },
      })
    );

    this.entradaForm.get('entrada')?.valueChanges.subscribe((entrada: any) => {
      this.entradaSeleccionada = entrada;

      if (entrada?.id) {
        // Llamada al endpoint que devuelve los tipos de entrada por id
        this.suscripcion.add(
          this.eService.getTiposPorEntrada(entrada.id).subscribe({
            next: (tipos: any) => {
              console.log('tipos', tipos);

              if (tipos?.length > 0) {
                this.tipoEntrada = tipos.map((t: any) => ({
                  value: t,
                  viewValue: t.nombre,
                }));

                this.tipoEntradaForm.get('tipoEntrada')?.enable();
                this.tipoEntradaForm.get('tipoEntrada')?.reset();
              } else {
                this.tipoEntrada = [];
                this.tipoEntradaForm.get('tipoEntrada')?.reset();
                this.tipoEntradaForm.get('tipoEntrada')?.disable();
              }
            },
            error: () => {
              console.error('Error al obtener los tipos de entrada');
            },
          })
        );
      } else {
        this.tipoEntrada = [];
        this.tipoEntradaForm.get('tipoEntrada')?.reset();
        this.tipoEntradaForm.get('tipoEntrada')?.disable();
      }
    });

    this.suscripcion.add(
      this.partidoService.getPartidos().subscribe({
        next: (lp: Partido[]) => {
          this.listadoPartidos = lp.map((p) => ({
            value: p,
            viewValue: `${formatDate(p.fecha, 'dd/MM/yyyy', 'en-US')}: ${
              p.equipoLocal
            } vs ${p.equipoVisitante}`,
          }));
        },
        error: () => {
          console.error('Error al obtener los partidos');
        },
      })
    );
    this.partidoForm.get('partido')?.valueChanges.subscribe((valor: any) => {
      this.partidoSeleccionado = `${formatDate(
        valor.fecha,
        'dd/MM/yyyy',
        'en-US'
      )} | ${valor.equipoLocal} vs ${valor.equipoVisitante}`;
    });
    this.suscripcion.add(
      this.transporteService.getTransportes().subscribe({
        next: (lt: Transporte[]) => {
          this.listadoTiposTransportes = lt.map((t) => ({
            value: t,
            viewValue: t.tipoTransporte,
          }));
        },
        error: () => {
          console.error('Error al obtener los partidos');
        },
      })
    );
    this.tipoTransporteForm
      .get('tipoTransporte')
      ?.valueChanges.subscribe((valor: any) => {
        console.log('valor', valor);

        this.transporteSeleccionado = valor.tipoTransporte;
        this.precioBoletoTransporte = Number(valor.precioBoleto ?? 0);
      });
    this.suscripcion.add(
      this.formaPagoService.getFormasPago().subscribe({
        next: (fp: FormaPago[]) => {
          this.formasPago = fp.map((f) => ({
            value: f,
            viewValue: f.nombre,
          }));
        },
        error: () => {
          console.error('Error al obtener formas de pago');
        },
      })
    );

    this.entradaForm.get('entrada')?.valueChanges.subscribe((valor: any) => {
      this.entradaSeleccionada = valor ?? null; // objeto completo
    });

    this.tipoEntradaForm
      .get('tipoEntrada')
      ?.valueChanges.subscribe((valor: any) => {
        console.log('valor valor', valor);
        if (!valor) {
          this.tipoEntradaSeleccionada = null;
          this.precioTipoEntrada = 0; // o mantenés el anterior
          return;
        }
        if (valor.nombre.toLowerCase() === 'popular') {
          this.precioTipoEntrada = 35000;
        } else if (valor.nombre.toLowerCase() === 'platea') {
          this.precioTipoEntrada = 50000;
        }
        console.log('this.precioTipoEntrada', this.precioTipoEntrada);

        this.tipoEntradaSeleccionada = valor ?? null; // objeto completo
      });

    this.formaPagoForm
      .get('formaPago')
      ?.valueChanges.subscribe((valor: any) => {
        this.formaPagoSeleccionada = valor.nombre;
      });
    this.unidadForm
      .get('unidadSeleccionada')
      ?.valueChanges.subscribe((valor: any) => {
        this.unidadTransporteSeleccionada = valor.unidad;
      });
    this.cantidadPersonasForm
      .get('cantidadPersonas')
      ?.valueChanges.subscribe((valor: any) => {
        this.cantidadPersonas = valor;
        this.actualizarMontoTotal();
        this.pasajerosFormArray.clear();
        for (let index = 0; index < valor; index++) {
          this.pasajerosFormArray.push(this.crearFormularioPasajeros());
        }
      });
    if (this.usuarioSuscripto === 'True') {
      this.formularioEmail.get('email')?.setValue(this.email);
      this.formularioEmail.get('email')?.disable();
      return;
    } else {
      this.formularioEmail.get('email')?.enable();
      this.formularioEmail.get('email')?.reset();
    }
  }
  onSeleccionTipoTransporte(tipo: any) {
    const tipoTransporte = tipo.tipoTransporte;
    if (tipoTransporte === 'Traffic') {
      this.transporteService
        .getAsientosUnidadesTraffics()
        .subscribe((res: any) => {
          this.lugaresDisponibles =
            res.resultado
              ?.filter((u: any) => u.disponibles > 0)
              .map((u: any) => ({
                ...u,
                unidad: this.unidadNombres[u.unidad] || `${u.unidad}`,
              })) ?? [];
        });
    } else if (tipoTransporte === 'Colectivo') {
      this.transporteService
        .getAsientosUnidadesColectivos()
        .subscribe((res: any) => {
          console.log(res);

          this.lugaresDisponibles =
            res.resultado
              ?.filter((u: any) => u.disponibles > 0)
              .map((u: any) => {
                console.log('u', u);

                const unidadKey = Number(u.unidad); // asegurar que es número
                return {
                  ...u,
                  nombreUnidad: this.unidadNombres[unidadKey] || `${unidadKey}`,
                };
              }) ?? [];
        });
    }
  }
  actualizarMontoTotal() {
    const cantidad =
      Number(this.cantidadPersonasForm.value.cantidadPersonas) || 0;
    const precioBoletoTransporte = Number(this.precioBoletoTransporte) || 0;
    this.montoTotalTodo =
      precioBoletoTransporte * Number(this.cantidadPersonas) +
      Number(this.precioTipoEntrada);
  }
  finalizarCompra() {
    const emailUsuario = this.formularioEmail.value.email;
    const unidadSeleccionada = this.unidadForm.value.unidadSeleccionada;
    const cantidadSolicitada = Number(
      this.cantidadPersonasForm.value.cantidadPersonas
    );
    const precioUnitario = Number(this.precioBoletoTransporte);

    // 1️⃣ Verificar disponibilidad de asientos
    this.transporteService
      .getAsientosDisponibles(unidadSeleccionada?.transporteId)
      .subscribe({
        next: (res) => {
          const disponibles = res.disponibles;
          if (cantidadSolicitada > disponibles) {
            Swal.fire({
              icon: 'error',
              title: 'Asientos insuficientes',
              text: `Solo quedan ${disponibles} asientos disponibles.`,
            });
            return;
          }

          // Calcular total
          this.actualizarMontoTotal();

          // 2️⃣ Crear ticket en el backend
          const ticketPayload = {
            idUsuario: 1, // ajusta según tu lógica de usuario
            id: 0, // si tu backend genera el ID automáticamente, se puede enviar 0 o null
            idFormasPago: 3,
            fechaEmision: new Date(),
            idEstado: 1, // pendiente de pago
            total: this.montoTotalTodo,
            precioUnitario: precioUnitario,
            detalleTickets: [], // inicializamos vacío
            emailUsuario: emailUsuario ?? '',
            externalReference: `REF_${new Date().getTime()}`,
          };

          this.ticketService.postTicket(ticketPayload).subscribe({
            next: (ticketCreado: any) => {
              const ticketId = ticketCreado.resultado.id;

              // 3️⃣ Crear detalles de cada pasajero
              const detalles: any[] = [];
              for (let i = 0; i < cantidadSolicitada; i++) {
                const pasajeroForm = this.pasajerosFormArray.at(i);
                detalles.push({
                  idTicket: ticketId,
                  idTransporte: unidadSeleccionada?.transporteId,
                  precio: precioUnitario,
                  total: precioUnitario,
                  cantidad: 1,
                  idAsiento: 10, // Ajustar según tu lógica
                  idPartido: this.partidoForm.value.partido?.id,
                  grupoSanguineo: pasajeroForm.get('grupoSanguineo')?.value,
                  dni: pasajeroForm.get('dni')?.value,
                  idEntrada: this.entradaSeleccionada?.id,
                  idTipoEntrada: this.tipoEntradaSeleccionada?.id,
                });
              }

              // 4️⃣ Guardar detalles y subir archivos si existen
              detalles.forEach((detalle, i) => {
                this.detalleTicketService.postDetalleTicket(detalle).subscribe({
                  next: (detalleCreado: any) => {
                    console.log('detalleCreado', detalleCreado);

                    const archivos: File[] =
                      this.pasajerosFormArray.at(i)?.get('archivos')?.value ||
                      [];
                    if (archivos.length > 0) {
                      this.crearDetalleYSubirArchivos(
                        detalleCreado.resultado.id,
                        archivos
                      );
                    }
                  },
                  error: (err) => console.error('Error al crear detalle', err),
                });
              });

              // 5️⃣ Preparar datos para MercadoPago
              const mpRequest: PreferenciaRequest = {
                title: `Ticket #${ticketId}`,
                quantity: 1,
                price: this.precioBoletoTransporte,
                external_reference: ticketId.toString(),
              };
              this.queueService.releaseQueue().subscribe({
                next: () => {
                  console.log('Usuario liberado de la cola');
                },
                error: (err) => console.error('Error liberando la cola', err),
              });
              // 6️⃣ Crear preferencia en MercadoPago
              this.mpService.crearPreferencia(mpRequest).subscribe({
                next: (pref) => {
                  // 7️⃣ Redirigir al checkout
                  // this.mpService.redirectToCheckout(pref.init_point);
                  const redirectUrl = `${pref.init_point}&external_reference=${ticketPayload.externalReference}`;
                  window.location.href = redirectUrl;
                },
                error: (err) => {
                  console.error('Error al crear preferencia de pago:', err);
                  Swal.fire('Error', 'No se pudo iniciar el pago', 'error');
                },
              });

              // 8️⃣ Enviar email de confirmación
              this.enviarEmail();

              // 9️⃣ Mostrar SnackBar de éxito
              // this.openSnackBar();
            },
            error: (err) => {
              console.error('Error al crear ticket:', err);
              Swal.fire('Error', 'No se pudo finalizar la compra', 'error');
            },
          });
        },
        error: (err) => {
          console.error('Error al verificar disponibilidad de asientos:', err);
          Swal.fire(
            'Error',
            'No se pudo verificar disponibilidad de asientos',
            'error'
          );
        },
      });
  }
  // finalizarCompra() {
  // const queueId = this.queueService.getQueueId();
  // if (!queueId) {
  //   Swal.fire({
  //     icon: 'warning',
  //     title: 'Error',
  //     text: 'No se encontró tu turno en la lista de espera.',
  //   });
  //   return;
  // }

  // // 1️⃣ Consultar el estado real en el backend
  // this.queueService.checkStatus(queueId).subscribe({
  //   next: (res: any) => {
  //     if (res.status !== 'Active') {
  //       Swal.fire({
  //         icon: 'warning',
  //         title: 'Debes esperar tu turno',
  //         text: 'Todavía no es tu turno en la lista de espera.',
  //       });
  //       return;
  //     }

  // 2️⃣ Si es activo, continuar con la compra
  // this.procesarCompra();
  //   },
  //   error: (err) => {
  //     console.error('Error al consultar estado de la cola:', err);
  //     Swal.fire(
  //       'Error',
  //       'No se pudo verificar tu turno en la lista de espera',
  //       'error'
  //     );
  //   },
  // });
  // }

  // Función separada para mantener el flujo de compra
  // private procesarCompra() {
  //   const emailUsuario = this.formularioEmail.value.email;
  //   const unidadSeleccionada = this.unidadForm.value.unidadSeleccionada;
  //   const cantidadSolicitada = Number(
  //     this.cantidadPersonasForm.value.cantidadPersonas
  //   );
  //   const precioUnitario = Number(this.precioBoletoTransporte);

  //   // 2️⃣ Verificar disponibilidad de asientos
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
  //         this.actualizarMontoTotal();

  //         // 3️⃣ Crear ticket
  //         const ticketPayload: any = {
  //           idUsuario: 1,
  //           // id: 0,
  //           id: this.queueService.getQueueId(), // <-- enviar queueId
  //           idFormasPago: 3,
  //           fechaEmision: new Date(),
  //           idEstado: 1,
  //           total: this.montoTotalTodo,
  //           precioUnitario: precioUnitario,
  //           detalleTickets: [],
  //           emailUsuario: emailUsuario ?? '',
  //           externalReference: `REF_${new Date().getTime()}`,
  //         };

  //         this.ticketService.postTicket(ticketPayload).subscribe({
  //           next: (ticketCreado: any) => {
  //             const ticketId = ticketCreado.resultado.id;

  //             // 4️⃣ Crear detalles de pasajeros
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

  //             detalles.forEach((detalle, i) => {
  //               this.detalleTicketService.postDetalleTicket(detalle).subscribe({
  //                 next: (detalleCreado: any) => {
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

  //             // 5️⃣ Liberar la cola en backend
  //             // this.queueService.releaseQueue().subscribe({
  //             //   next: () => console.log('Usuario liberado de la cola'),
  //             //   error: (err) => console.error('Error liberando la cola', err),
  //             // });

  //             // 6️⃣ Crear preferencia MercadoPago
  //             const mpRequest: PreferenciaRequest = {
  //               title: `Ticket #${ticketId}`,
  //               quantity: 1,
  //               price: precioUnitario,
  //               external_reference: ticketPayload.externalReference,
  //             };

  //             this.mpService.crearPreferencia(mpRequest).subscribe({
  //               next: (pref) => {
  //                 const redirectUrl = `${pref.init_point}&external_reference=${ticketPayload.externalReference}`;
  //                 window.location.href = redirectUrl;
  //               },
  //               error: (err) => {
  //                 console.error('Error al crear preferencia de pago:', err);
  //                 Swal.fire('Error', 'No se pudo iniciar el pago', 'error');
  //               },
  //             });

  //             // 7️⃣ Enviar email de confirmación
  //             this.enviarEmail();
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

  pagarConMercadoPago() {
    const ticket = this.ticketCreado;
    if (!ticket) {
      Swal.fire('Error', 'No se encontró el ticket', 'error');
      return;
    }
    const req = {
      title: `Ticket #${ticket.id}`,
      quantity: 1,
      price: Number(this.precioBoletoTransporte),
      // emailUsuario: ticket.emailUsuario,
      external_reference: ticket.externalReference,
    };

    this.mpService.crearPreferencia(req).subscribe({
      next: (pref: any) => {
        this.mpService.redirectToCheckout(pref.init_point);
      },
      error: (err) => {
        console.error('Error al crear preferencia de pago:', err);
        Swal.fire('Error', 'No se pudo iniciar el pago', 'error');
      },
    });
  }

  openSnackBar() {
    this._snackBar.open('¡Compra realizada con éxito!', '', {
      duration: 2000,
    });
  }
  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }
  async enviarEmail() {
    try {
      const response = await emailjs.send(
        'service_7r3m5ch',
        'template_lw8p27w',
        {
          from_name: 'Ruta Pirata',
          reply_to: 'Comprador',
          images_to: this.imagen,
        },
        '2c_9IHda4Wwugmk7t'
      );
    } catch (error) {
      console.error('Error al enviar el correo electrónico:', error);
    }
  }
  crearFormularioPasajeros(): any {
    return this._formBuilder.group({
      dni: ['', Validators.required],
      grupoSanguineo: ['', Validators.required],
      archivos: [[]],
    });
  }
  crearDetalleYSubirArchivos(idDetalleTicket: number, archivos: File[]) {
    if (archivos.length === 0) return;
    this.adjuntoService
      .subirArchivosPorDetalle(idDetalleTicket, archivos)
      .subscribe({
        next: () => {},
        error: (err) => {
          console.error('Error al subir archivos:', err);
        },
      });
  }
  onFileSelected(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;
    const archivos = Array.from(input.files);
    const pasajeroForm = this.pasajerosFormArray.at(index);
    if (pasajeroForm) {
      pasajeroForm.get('archivos')?.setValue(archivos);
      pasajeroForm.get('archivos')?.markAsDirty();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.validarResolucion();
  }

  validarResolucion() {
    this.vistaCelular = window.innerWidth < 768; // ej: breakpoint mobile
  }
}
