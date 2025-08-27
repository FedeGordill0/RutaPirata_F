import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { FormaEnvioService } from '../../../../Services/forma-envio.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-forma-envio-modificar',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
  ],
  templateUrl: './forma-envio-modificar.component.html',
  styleUrl: './forma-envio-modificar.component.css',
})
export class FormaEnvioModificarComponent implements OnInit, OnDestroy {
  formulario: FormGroup;
  formaEnvio: any;
  private suscripcion = new Subscription();

  constructor(
    private formaEnvioService: FormaEnvioService,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute
  ) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: ['', Validators.required],
      estado: true,
    });
  }
  ngOnInit(): void {
    this.mostrarFormulario();
  }
  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  modificarFormaEnvio() {
    this.formaEnvio = this.formulario.value;
    this.formaEnvioService.putFormaEnvio(this.formaEnvio).subscribe({
      next: () => {},
      error: () => {},
    });
  }

  mostrarFormulario() {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        const id = params['id'];

        if (id) {
          this.formaEnvioService.getFormaEnvioID(id).subscribe({
            next: (f: any) => {
              this.formaEnvio = f;
              this.formulario = this.fb.group({
                id: f.resultado.id,
                nombre: f.resultado.nombre,
                descripcion: f.resultado.descripcion,
                precio: f.resultado.precio,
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
