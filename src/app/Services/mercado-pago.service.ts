import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PreferenciaRequest {
  title: string;
  quantity: number;
  price: number;
  external_reference: string;
}

export interface PreferenciaResponse {
  id: string;
  init_point: string;
  external_reference: string; // Añadir esto para coincidir con tu backend
}

export interface PagoStatusResponse {
  approved: boolean;
  status?: string; // 'approved' | 'pending' | 'rejected'
  payment_id?: string;
  external_reference?: string;
}

@Injectable({
  providedIn: 'root',
})
export class MercadoPagoService {
  baseUrl = 'https://localhost:7045/api/MercadoPago'; // Cambia el puerto si es necesario

  constructor(private http: HttpClient) {}

  // mercado-pago.service.ts
  crearPreferencia(req: PreferenciaRequest): Observable<PreferenciaResponse> {
    return this.http
      .post<PreferenciaResponse>(`${this.baseUrl}/crear-preferencia`, req)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error completo al crear preferencia:', error);
          let errorMessage = 'No se pudo crear la preferencia de pago';

          if (error.status === 500 && error.error?.error) {
            errorMessage += `. Error del servidor: ${error.error.error}`;
          } else if (error.status === 400) {
            errorMessage = 'Datos inválidos para crear el pago';
          }

          return throwError(() => new Error(errorMessage));
        })
      );
  }

  validarPago(
    paymentId?: string,
    externalReference?: string
  ): Observable<PagoStatusResponse> {
    let params = {};

    if (paymentId) {
      params = { paymentId };
    } else if (externalReference) {
      params = { externalReference };
    } else {
      return throwError(
        () => new Error('Se requiere paymentId o externalReference')
      );
    }

    return this.http
      .get<PagoStatusResponse>(`${this.baseUrl}/validar-pago`, { params })
      .pipe(
        catchError((error) => {
          console.error('Error al validar pago:', error);
          return throwError(
            () => new Error('No se pudo verificar el estado del pago')
          );
        })
      );
  } // Para manejar redirección directa
  redirectToCheckout(initPoint: string): void {
    window.location.href = initPoint;
  }

  // Para manejar el brick de MercadoPago
  initializeBrick(
    preferenceId: string,
    containerId: string = 'wallet_container'
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const mp = new (window as any).MercadoPago(
        'TEST-b900bea8-3d09-485b-955d-7ab2d6551ac0',
        {
          locale: 'es-AR',
        }
      );

      mp.bricks().create('wallet', containerId, {
        initialization: { preferenceId },
        callbacks: {
          onReady: () => resolve(),
          onError: (error: any) => reject(error),
        },
      });
    });
  }
  private getBaseUrl(): string {
    // Cambia según tu ambiente
    return environment.production
      ? 'https://tudominio.com/api/MercadoPago'
      : 'http://localhost:7045/api/MercadoPago';
  }
}
