import { HttpClientModule } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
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
import { Subscription } from 'rxjs';
import { PartidoService } from '../../../../Services/partido.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-partido-alta',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    RouterModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './partido-alta.component.html',
  styleUrl: './partido-alta.component.css',
})
export class PartidoAltaComponent implements OnInit, OnDestroy {
  private suscripcion = new Subscription();
  formulario: FormGroup;
  partido: any;

  constructor(private ps: PartidoService, private fb: FormBuilder) {
    this.formulario = this.fb.group({
      fecha: ['', Validators.required],
      equipoLocal: ['', Validators.required],
      equipoVisitante: ['', Validators.required],
      ubicacion: ['', Validators.required],
      torneo: ['', Validators.required],
      resultado: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  insertarPartido() {
    this.partido = this.formulario.value;
    this.ps.postPartido(this.partido).subscribe({
      next: () => {},
      error: () => {},
    });
  }
}
