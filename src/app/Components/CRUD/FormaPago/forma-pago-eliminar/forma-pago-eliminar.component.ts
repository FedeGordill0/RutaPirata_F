import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { FormaPagoService } from '../../../../Services/forma-pago.service';

@Component({
  selector: 'app-forma-pago-eliminar',
  imports: [],
  templateUrl: './forma-pago-eliminar.component.html',
  styleUrl: './forma-pago-eliminar.component.css',
})
export class FormaPagoEliminarComponent implements OnInit, OnDestroy {
  private suscripcion = new Subscription();
  @Input() formaPago: any;
  @Output() onEliminar = new EventEmitter();

  constructor(private formaPagoService: FormaPagoService) {}

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  eliminarFormaPago() {
    this.formaPagoService.deleteFormaPago(this.formaPago).subscribe({
      next: () => {
        this.onEliminar.emit();
      },
      error: () => {},
    });
  }
}
