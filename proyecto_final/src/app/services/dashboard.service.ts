import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { Cliente, Venta } from '../models';

export interface DashboardStats {
  ventasHoy: number;
  ventasMes: number;
  totalClientes: number;
  ingresosMes: number;
  ventasPorDia: { label: string; total: number }[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private baseUrl = 'https://localhost:7171/api';

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return forkJoin({
      clientes: this.http.get<Cliente[]>(`${this.baseUrl}/clientes`),
      ventas: this.http.get<Venta[]>(`${this.baseUrl}/ventas`),
    }).pipe(
      map(({ clientes, ventas }) => {
        const hoy = new Date();
        const hoyStr = hoy.toISOString().slice(0, 10);
        const mesStr = hoyStr.slice(0, 7);
        const ventasHoy = ventas.filter(v => v.fechaVenta?.slice(0, 10) === hoyStr).length;
        const ventasDelMes = ventas.filter(v => v.fechaVenta?.startsWith(mesStr));
        const ingresosMes = ventasDelMes.reduce((s, v) => s + v.total, 0);
        const ventasPorDia = this.last7Days().map(d => ({
          label: d.slice(5),
          total: ventas.filter(v => v.fechaVenta?.slice(0, 10) === d).reduce((s, v) => s + v.total, 0),
        }));
        return { ventasHoy, ventasMes: ventasDelMes.length, totalClientes: clientes.length, ingresosMes, ventasPorDia };
      })
    );
  }

  private last7Days(): string[] {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().slice(0, 10);
    });
  }
}
