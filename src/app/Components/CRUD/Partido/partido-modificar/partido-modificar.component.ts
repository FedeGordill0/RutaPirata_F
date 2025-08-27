import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { PartidoService } from '../../../../Services/partido.service';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Partido } from '../../../../Interfaces/partido';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-partido-modificar',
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

  templateUrl: './partido-modificar.component.html',
  styleUrl: './partido-modificar.component.css',
})
export class PartidoModificarComponent implements OnInit, OnDestroy {
  private suscripcion = new Subscription();
  formulario: FormGroup;
  partido: any;

  constructor(
    private ps: PartidoService,
    private fb: FormBuilder,
    private ar: ActivatedRoute
  ) {
    this.formulario = this.fb.group({
      fecha: ['', Validators.required],
      equipoLocal: ['', Validators.required],
      equipoVisitante: ['', Validators.required],
      ubicacion: ['', Validators.required],
      torneo: ['', Validators.required],
      resultado: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.mostrarDatosForm();
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  modificarPartido() {
    this.partido = this.formulario.value;
    this.ps.putPartido(this.partido).subscribe({
      next: () => {},
      error: () => {},
    });
  }

  mostrarDatosForm() {
    this.ar.params.subscribe({
      next: (params) => {
        const id = params['id'];

        if (id) {
          this.ps.getPartidoID(id).subscribe({
            next: (p: any) => {
              this.partido = p;

              this.formulario = this.fb.group({
                id: p.resultado.id,
                fecha: this.formatDate(p.resultado.fecha),
                equipoLocal: p.resultado.equipoLocal,
                equipoVisitante: p.resultado.equipoVisitante,
                ubicacion: p.resultado.ubicacion,
                torneo: p.resultado.torneo,
                resultado: p.resultado.resultado,
              });
            },
            error: () => {},
          });
        }
      },
      error: () => {},
    });
  }
  formatDate(fecha: string): string {
    const date = new Date(fecha);
    return date.toISOString().split('T')[0];
  }
}
