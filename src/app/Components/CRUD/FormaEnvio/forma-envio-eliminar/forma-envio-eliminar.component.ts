import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { FormasEnvio } from '../../../../Interfaces/formas-envio';
import { FormaEnvioService } from '../../../../Services/forma-envio.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-forma-envio-eliminar',
  imports: [],
  templateUrl: './forma-envio-eliminar.component.html',
  styleUrl: './forma-envio-eliminar.component.css',
})
export class FormaEnvioEliminarComponent implements OnInit, OnDestroy {
  @Output() onEliminar = new EventEmitter();
  private suscripcion = new Subscription();
  @Input() formaEnvio: any;

  constructor(private formaEnvioService: FormaEnvioService) {}

  ngOnInit(): void {}
  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  eliminarFormaEnvio() {
    this.formaEnvioService.deleteFormaEnvio(this.formaEnvio).subscribe({
      next: () => {
        this.onEliminar.emit();
      },
      error: () => {},
    });
  }
}
