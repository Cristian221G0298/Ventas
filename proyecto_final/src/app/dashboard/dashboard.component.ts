import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DashboardService, DashboardStats } from '../services/dashboard.service';
import { GeoService, GeoResult } from '../services/geo.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, CurrencyPipe],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Dashboard</h1>
          <p class="subtitle">Resumen general del negocio</p>
        </div>
        <a routerLink="/pagos" class="btn-secondary">💳 Simular Pago</a>
      </div>

      <div class="stats-grid" *ngIf="!loading">
        <div class="stat-card blue">
          <div class="stat-icon">📅</div>
          <div class="stat-body">
            <span class="stat-label">Ventas hoy</span>
            <span class="stat-value">{{ stats?.ventasHoy ?? 0 }}</span>
          </div>
        </div>
        <div class="stat-card indigo">
          <div class="stat-icon">📊</div>
          <div class="stat-body">
            <span class="stat-label">Ventas este mes</span>
            <span class="stat-value">{{ stats?.ventasMes ?? 0 }}</span>
          </div>
        </div>
        <div class="stat-card teal">
          <div class="stat-icon">👥</div>
          <div class="stat-body">
            <span class="stat-label">Clientes</span>
            <span class="stat-value">{{ stats?.totalClientes ?? 0 }}</span>
          </div>
        </div>
        <div class="stat-card green">
          <div class="stat-icon">💰</div>
          <div class="stat-body">
            <span class="stat-label">Ingresos del mes</span>
            <span class="stat-value small">{{ (stats?.ingresosMes ?? 0) | currency:'MXN':'symbol':'1.0-0' }}</span>
          </div>
        </div>
      </div>

      <div *ngIf="loading" class="loading-banner">
        <span class="spinner"></span> Cargando datos del dashboard...
      </div>

      <div class="two-col" *ngIf="!loading">
        <div class="card chart-card">
          <div class="card-header">
            <h2>Ventas — últimos 7 días</h2>
            <span class="badge-info">Chart.js</span>
          </div>
          <canvas #barCanvas height="220"></canvas>
        </div>

        <div class="card geo-card">
          <div class="card-header">
            <h2>Buscar ubicación de cliente</h2>
            <span class="badge-info">OpenStreetMap</span>
          </div>
          <div class="geo-search">
            <input class="input" [(ngModel)]="geoQuery" placeholder="Ej: Monterrey, NL" (keydown.enter)="buscarUbicacion()" />
            <button class="btn-primary" (click)="buscarUbicacion()" [disabled]="buscandoGeo">
              {{ buscandoGeo ? 'Buscando…' : 'Buscar' }}
            </button>
          </div>
          <div *ngIf="geoError" class="geo-error">{{ geoError }}</div>
          <div *ngIf="geoResultados.length > 0" class="geo-results">
            <div class="geo-item" *ngFor="let r of geoResultados" (click)="seleccionarGeo(r)" [class.selected]="geoSeleccionado === r">
              <div class="geo-name">{{ r.display_name }}</div>
              <div class="geo-coords">Lat: <strong>{{ r.lat }}</strong> &nbsp; Lon: <strong>{{ r.lon }}</strong></div>
            </div>
          </div>
          <div *ngIf="geoSeleccionado" class="map-wrapper">
            <iframe [src]="mapSafeUrl" width="100%" height="180" frameborder="0" scrolling="no" style="border-radius:8px"></iframe>
          </div>
        </div>
      </div>

      <div class="quick-links" *ngIf="!loading">
        <a routerLink="/clientes" class="quick-link"><span class="ql-icon">👥</span><span>Ver Clientes</span></a>
        <a routerLink="/ventas" class="quick-link"><span class="ql-icon">💰</span><span>Ver Ventas</span></a>
        <a routerLink="/pagos" class="quick-link accent"><span class="ql-icon">💳</span><span>Simular Pago (Stripe)</span></a>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.75rem; }
    .page-header h1 { font-size: 1.5rem; font-weight: 700; margin: 0 0 4px; color: #111; }
    .subtitle { font-size: 0.875rem; color: #6b7280; margin: 0; }
    .btn-secondary { display: inline-flex; align-items: center; gap: 6px; background: #fff; border: 1px solid #e5e7eb; color: #374151; padding: 8px 16px; border-radius: 8px; font-size: 0.875rem; text-decoration: none; font-weight: 500; }
    .btn-secondary:hover { background: #f9fafb; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 1.75rem; }
    .stat-card { border-radius: 12px; padding: 1.25rem; display: flex; align-items: center; gap: 14px; border: 1px solid transparent; }
    .stat-card.blue   { background: #eff6ff; border-color: #bfdbfe; }
    .stat-card.indigo { background: #eef2ff; border-color: #c7d2fe; }
    .stat-card.teal   { background: #f0fdfa; border-color: #99f6e4; }
    .stat-card.green  { background: #f0fdf4; border-color: #bbf7d0; }
    .stat-icon { font-size: 1.8rem; line-height: 1; }
    .stat-body { display: flex; flex-direction: column; gap: 4px; }
    .stat-label { font-size: 0.75rem; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; }
    .stat-value { font-size: 1.6rem; font-weight: 700; color: #111; line-height: 1; }
    .stat-value.small { font-size: 1.1rem; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.25rem; }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .card-header h2 { font-size: 0.9rem; font-weight: 600; margin: 0; color: #374151; }
    .badge-info { font-size: 0.7rem; font-weight: 600; background: #eef2ff; color: #4f46e5; padding: 2px 8px; border-radius: 99px; }
    .geo-search { display: flex; gap: 8px; margin-bottom: 12px; }
    .input { flex: 1; padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 0.875rem; outline: none; }
    .input:focus { border-color: #818cf8; }
    .btn-primary { background: #4f46e5; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-size: 0.875rem; cursor: pointer; font-weight: 500; white-space: nowrap; }
    .btn-primary:hover:not(:disabled) { background: #4338ca; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .geo-results { max-height: 160px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; }
    .geo-item { padding: 8px 10px; border: 1px solid #e5e7eb; border-radius: 8px; cursor: pointer; transition: all 0.15s; }
    .geo-item:hover { background: #f5f3ff; border-color: #c7d2fe; }
    .geo-item.selected { background: #eef2ff; border-color: #818cf8; }
    .geo-name { font-size: 0.8rem; color: #374151; margin-bottom: 2px; }
    .geo-coords { font-size: 0.75rem; color: #9ca3af; }
    .geo-error { color: #dc2626; font-size: 0.82rem; margin-bottom: 8px; }
    .map-wrapper { border-radius: 8px; overflow: hidden; }
    .quick-links { display: flex; gap: 12px; }
    .quick-link { display: flex; align-items: center; gap: 8px; text-decoration: none; background: #fff; border: 1px solid #e5e7eb; color: #374151; padding: 10px 18px; border-radius: 10px; font-size: 0.875rem; font-weight: 500; transition: all 0.15s; }
    .quick-link:hover { background: #f5f3ff; border-color: #c7d2fe; }
    .quick-link.accent { background: #eef2ff; border-color: #c7d2fe; color: #4f46e5; }
    .quick-link.accent:hover { background: #e0e7ff; }
    .ql-icon { font-size: 1.1rem; }
    .loading-banner { padding: 3rem; text-align: center; color: #6b7280; font-size: 0.9rem; }
    .spinner { display: inline-block; width: 14px; height: 14px; border: 2px solid #e5e7eb; border-top-color: #4f46e5; border-radius: 50%; animation: spin 0.6s linear infinite; vertical-align: middle; margin-right: 6px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } .two-col { grid-template-columns: 1fr; } }
  `],
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;

  stats: DashboardStats | null = null;
  loading = true;
  geoQuery = '';
  geoResultados: GeoResult[] = [];
  geoSeleccionado: GeoResult | null = null;
  buscandoGeo = false;
  geoError = '';
  mapSafeUrl: any = null;

  private chart: Chart | null = null;

  constructor(private dashboardSvc: DashboardService, private geoSvc: GeoService) {}

  ngOnInit() {
    this.dashboardSvc.getStats().subscribe({
      next: (s) => { this.stats = s; this.loading = false; setTimeout(() => this.initChart(), 100); },
      error: () => {
        this.stats = { ventasHoy: 0, ventasMes: 0, totalClientes: 0, ingresosMes: 0, ventasPorDia: this.mockDias() };
        this.loading = false;
        setTimeout(() => this.initChart(), 100);
      },
    });
  }

  ngAfterViewInit() { if (this.stats) this.initChart(); }

  ngOnDestroy() { this.chart?.destroy(); }

  private initChart() {
    if (!this.barCanvas || !this.stats) return;
    if (this.chart) this.chart.destroy();
    const ctx = this.barCanvas.nativeElement.getContext('2d')!;
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.stats.ventasPorDia.map(d => d.label),
        datasets: [{ label: 'Total ($)', data: this.stats.ventasPorDia.map(d => d.total), backgroundColor: 'rgba(99,102,241,0.7)', borderColor: '#4f46e5', borderWidth: 1, borderRadius: 6 }],
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { font: { size: 11 } } }, x: { ticks: { font: { size: 11 } } } } },
    });
  }

  buscarUbicacion() {
    const q = this.geoQuery.trim();
    if (!q) return;
    this.buscandoGeo = true;
    this.geoError = '';
    this.geoResultados = [];
    this.geoSeleccionado = null;
    this.mapSafeUrl = null;
    this.geoSvc.buscar(q).subscribe({
      next: (res) => { this.buscandoGeo = false; res.length === 0 ? this.geoError = 'No se encontraron resultados.' : this.geoResultados = res.slice(0, 5); },
      error: () => { this.buscandoGeo = false; this.geoError = 'Error al contactar OpenStreetMap.'; },
    });
  }

  seleccionarGeo(r: GeoResult) {
    this.geoSeleccionado = r;
    const lat = parseFloat(r.lat);
    const lon = parseFloat(r.lon);
    this.mapSafeUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.05},${lat - 0.05},${lon + 0.05},${lat + 0.05}&layer=mapnik&marker=${lat},${lon}` as any;
  }

  private mockDias() {
    return Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return { label: d.toISOString().slice(5, 10), total: 0 }; });
  }
}
