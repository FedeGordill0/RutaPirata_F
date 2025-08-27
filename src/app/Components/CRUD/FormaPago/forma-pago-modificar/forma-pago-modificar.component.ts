import { Component } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { FormaPagoService } from '../../../../Services/forma-pago.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-forma-pago-modificar',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './forma-pago-modificar.component.html',
  styleUrl: './forma-pago-modificar.component.css',
})
export class FormaPagoModificarComponent {
  private suscripcion = new Subscription();
  formulario: FormGroup;
  formaPago: any;
  constructor(
    private formaPagoService: FormaPagoService,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute
  ) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      porcentaje: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.mostrarDatosForm();
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  modificarFormaPago() {
    this.formaPago = this.formulario.value;
    this.formaPagoService.putFormaPago(this.formaPago).subscribe({
      next: () => {},
      error: () => {},
    });
  }

  mostrarDatosForm() {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        const id = params['id'];

        if (id) {
          this.formaPagoService.getFormaPagoID(id).subscribe({
            next: (fp: any) => {
              this.formaPago = fp;

              this.formulario = this.fb.group({
                id: fp.resultado.id,
                nombre: fp.resultado.nombre,
                descripcion: fp.resultado.descripcion,
                porcentaje: fp.resultado.porcentaje,
              });
            },
            error: () => {},
          });
        }
      },
      error: () => {},
    });
  }
}
