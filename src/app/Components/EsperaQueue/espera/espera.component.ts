// espera.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

import { Observable, Subscription } from 'rxjs';
import { QueueService } from '../../../Services/queue.service';
import { NgIf } from '@angular/common';

interface QueueResponse {
  id: string;
  status: string;
  position: number;
}

@Component({
  selector: 'app-espera',
  imports: [NgIf],
  templateUrl: './espera.component.html',
  styleUrls: ['./espera.component.css'],
})
export class EsperaComponent implements OnInit, OnDestroy {
  queueId!: string;
  status: string = '';
  position: number = 0;

  constructor(private queueService: QueueService, private router: Router) {}

  ngOnInit(): void {
    const userId = localStorage.getItem('id'); // o como tengas el usuario logueado
    if (!userId) {
      // Si no hay usuario, lo redirigimos al login
      this.router.navigate(['/login']);
      return;
    }

    // Entrar a la cola
    this.queueService.joinQueue(userId).subscribe((res) => {
      this.queueId = res.id;
      this.status = res.status;
      this.position = res.position;

      // Guardamos el queueId en el servicio
      this.queueService.setQueueId(this.queueId);

      // Empezamos a chequear estado
      this.queueService.startCheckingStatus((res: QueueResponse) => {
        this.status = res.status;
        this.position = res.position;

        // Cuando esté activo, vamos al componente de compra
        if (res.status === 'Active') {
          this.router.navigate(['/compraBoleto']);
        }
      });
    });
  }

  ngOnDestroy(): void {
    // Detenemos el chequeo al salir del componente
    this.queueService.stopChecking();
  }
}
