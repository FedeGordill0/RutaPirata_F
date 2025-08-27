import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, interval, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface QueueResponse {
  id: string; // Guid devuelto por la API
  status: string; // 'Waiting', 'Active', 'Completed'
  position: number;
}

@Injectable({
  providedIn: 'root',
})
export class QueueService {
  private queueId!: string;
  private checkInterval!: Subscription;
  api_url = environment.api_url;
  constructor(private http: HttpClient) {}

  joinQueue(userId: string): Observable<QueueResponse> {
    return this.http.post<QueueResponse>(`${this.api_url}/queue/join-queue`, {
      userId,
    });
  }

  private queueStatus: string = '';

  getStatus(): string {
    return this.queueStatus;
  }

  startCheckingStatus(callback: (res: QueueResponse) => void) {
    this.checkInterval = interval(5000)
      .pipe(
        switchMap(() =>
          this.http.get<QueueResponse>(
            `${this.api_url}/queue/check-status/${this.queueId}`
          )
        )
      )
      .subscribe((res) => {
        this.queueStatus = res.status; // guardar estado
        callback(res);
        if (res.status === 'Active') {
          this.stopChecking();
        }
      });
  }
  releaseQueue(): Observable<any> {
    const queueId = this.getQueueId();
    if (!queueId) throw new Error('No queueId set');
    return this.http.post(`${this.api_url}/queue/release/${queueId}`, {});
  }
  stopChecking() {
    if (this.checkInterval) {
      this.checkInterval.unsubscribe();
    }
  }

  setQueueId(id: string) {
    this.queueId = id;
  }

  getQueueId() {
    return this.queueId;
  }
  checkStatus(queueId: string): Observable<QueueResponse> {
    return this.http.get<QueueResponse>(
      `${this.api_url}/queue/check-status/${queueId}`
    );
  }
}
