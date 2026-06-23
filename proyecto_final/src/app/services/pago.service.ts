import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pago {
  id?: number;
  ventaId: number;
  monto: number;
  metodo: string;
  fechaPago?: string;
  stripePaymentIntentId?: string;
  estado?: 'pendiente' | 'completado' | 'fallido';
}

@Injectable({ providedIn: 'root' })
export class PagoService {
  private url = 'https://localhost:7171/api/pagos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Pago[]> {
    return this.http.get<Pago[]>(this.url);
  }

  create(pago: Pago): Observable<Pago> {
    return this.http.post<Pago>(this.url, pago);
  }
}
