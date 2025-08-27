import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { FormaEnvioService } from '../../../../Services/forma-envio.service';

@Component({
  selector: 'app-forma-envio-alta',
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
  templateUrl: './forma-envio-alta.component.html',
  styleUrl: './forma-envio-alta.component.css',
})
export class FormaEnvioAltaComponent {
  formulario: FormGroup;
  formaEnvio: any;
  constructor(
    private formaEnvioService: FormaEnvioService,
    private fb: FormBuilder
  ) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: ['', Validators.required],
      estado: true,
    });
  }

  insertarFormaEnvio() {
    this.formaEnvio = this.formulario.value;
    this.formaEnvioService.postFormaEnvio(this.formaEnvio).subscribe({
      next: () => {},
      error: () => {},
    });
  }
}
