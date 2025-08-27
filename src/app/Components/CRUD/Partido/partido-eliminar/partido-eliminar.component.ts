import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { PartidoService } from '../../../../Services/partido.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-partido-eliminar',
  imports: [],
  templateUrl: './partido-eliminar.component.html',
  styleUrl: './partido-eliminar.component.css',
})
export class PartidoEliminarComponent implements OnInit, OnDestroy {
  private suscripcion = new Subscription();
  @Input() partido: any;
  @Output() onEliminar = new EventEmitter();

  constructor(private ps: PartidoService) {}

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  eliminarPartido() {
    this.ps.deletePartido(this.partido).subscribe({
      next: () => {
        this.onEliminar.emit();
      },
      error: () => {},
    });
  }
}
