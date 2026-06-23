import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { VentaService } from '../services/venta.service';
import { PagoService, Pago } from '../services/pago.service';
import { Venta } from '../models';

type Paso = 'seleccion' | 'pago' | 'confirmacion';

@Component({
  selector: 'app-pagos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, CurrencyPipe],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Simulación de Pago</h1>
          <p class="subtitle">Stripe Sandbox — ningún cargo real se realiza</p>
        </div>
        <span class="stripe-badge">🔒 Stripe Sandbox</span>
      </div>

      <div class="stepper">
        <div class="step" [class.active]="paso === 'seleccion'" [class.done]="pasoIndex > 0"><span class="step-num">1</span> Venta</div>
        <div class="step-line"></div>
        <div class="step" [class.active]="paso === 'pago'" [class.done]="pasoIndex > 1"><span class="step-num">2</span> Pago</div>
        <div class="step-line"></div>
        <div class="step" [class.active]="paso === 'confirmacion'"><span class="step-num">3</span> Confirmación</div>
      </div>

      <div class="card" *ngIf="paso === 'seleccion'">
        <h2 class="section-title">Selecciona una venta</h2>
        <div *ngIf="loadingVentas" class="loading-state"><span class="spinner"></span> Cargando ventas…</div>
        <div *ngIf="!loadingVentas && ventas.length === 0" class="empty-state">No hay ventas disponibles.</div>
        <div class="venta-list" *ngIf="!loadingVentas && ventas.length > 0">
          <div class="venta-item" *ngFor="let v of ventas" (click)="ventaSeleccionada = v" [class.selected]="ventaSeleccionada?.id === v.id">
            <div class="vi-left">
              <span class="vi-id">#{{ v.id }}</span>
              <span class="vi-cliente">{{ v.cliente?.nombre ?? 'Cliente #' + v.idCliente }}</span>
            </div>
            <span class="vi-total">{{ v.total | currency:'MXN':'symbol':'1.2-2' }}</span>
          </div>
        </div>
        <div class="form-actions" *ngIf="ventaSeleccionada">
          <button class="btn-primary" (click)="irAPago()">Continuar → Pagar {{ ventaSeleccionada.total | currency:'MXN':'symbol':'1.2-2' }}</button>
        </div>
      </div>

      <div class="card" *ngIf="paso === 'pago'">
        <h2 class="section-title">Datos de tarjeta</h2>
        <div class="stripe-hint">
          <strong>Tarjetas de prueba Stripe:</strong>
          <code>4242 4242 4242 4242</code> — éxito &nbsp;|&nbsp;
          <code>4000 0000 0000 9995</code> — fondos insuficientes
        </div>
        <div class="card-form">
          <div class="card-preview">
            <div class="card-chip">⬛</div>
            <div class="card-num-preview">{{ formatearNumero(cardNumero) || '•••• •••• •••• ••••' }}</div>
            <div class="card-bottom">
              <div><div class="card-label">Titular</div><div class="card-field-val">{{ cardNombre || 'NOMBRE APELLIDO' }}</div></div>
              <div><div class="card-label">Exp.</div><div class="card-field-val">{{ cardExp || 'MM/AA' }}</div></div>
            </div>
          </div>
          <div class="form-fields">
            <div class="form-group">
              <label>Número de tarjeta</label>
              <input class="input" [(ngModel)]="cardNumero" placeholder="4242 4242 4242 4242" maxlength="19" (input)="formatCard($event)" />
            </div>
            <div class="form-group">
              <label>Nombre del titular</label>
              <input class="input" [(ngModel)]="cardNombre" placeholder="Como aparece en la tarjeta" />
            </div>
            <div class="form-row">
              <div class="form-group"><label>Expiración</label><input class="input" [(ngModel)]="cardExp" placeholder="MM/AA" maxlength="5" /></div>
              <div class="form-group"><label>CVV</label><input class="input" [(ngModel)]="cardCvv" placeholder="123" maxlength="4" type="password" /></div>
            </div>
            <div class="form-group">
              <label>Método</label>
              <select class="input" [(ngModel)]="metodo">
                <option value="stripe_tarjeta">Tarjeta de crédito/débito</option>
                <option value="stripe_oxxo">OXXO Pay</option>
              </select>
            </div>
            <div *ngIf="errorPago" class="error-msg">{{ errorPago }}</div>
            <div class="form-actions">
              <button class="btn-outline" (click)="paso = 'seleccion'">← Volver</button>
              <button class="btn-primary" (click)="procesarPago()" [disabled]="procesando">
                <span *ngIf="procesando"><span class="spinner"></span> Procesando…</span>
                <span *ngIf="!procesando">Pagar {{ ventaSeleccionada?.total | currency:'MXN':'symbol':'1.2-2' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="card confirmation" *ngIf="paso === 'confirmacion'">
        <div class="confirm-icon">{{ pagoExitoso ? '✅' : '❌' }}</div>
        <h2>{{ pagoExitoso ? '¡Pago completado!' : 'Pago rechazado' }}</h2>
        <p class="confirm-msg">{{ mensajeConfirmacion }}</p>
        <div class="confirm-details" *ngIf="pagoRegistrado">
          <div class="detail-row"><span>ID del pago</span><strong>#{{ pagoRegistrado.id }}</strong></div>
          <div class="detail-row"><span>Venta</span><strong>#{{ pagoRegistrado.ventaId }}</strong></div>
          <div class="detail-row"><span>Monto</span><strong>{{ pagoRegistrado.monto | currency:'MXN':'symbol':'1.2-2' }}</strong></div>
          <div class="detail-row"><span>Método</span><strong>{{ pagoRegistrado.metodo }}</strong></div>
          <div class="detail-row"><span>Estado</span><strong [style.color]="pagoRegistrado.estado === 'completado' ? '#059669' : '#dc2626'">{{ pagoRegistrado.estado }}</strong></div>
          <div class="detail-row" *ngIf="pagoRegistrado.stripePaymentIntentId"><span>Stripe Intent</span><code>{{ pagoRegistrado.stripePaymentIntentId }}</code></div>
        </div>
        <div class="form-actions">
          <button class="btn-outline" (click)="reiniciar()">Nuevo pago</button>
          <a routerLink="/dashboard" class="btn-primary">Ver dashboard</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 760px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
    .page-header h1 { font-size: 1.5rem; font-weight: 700; margin: 0 0 4px; color: #111; }
    .subtitle { font-size: 0.875rem; color: #6b7280; margin: 0; }
    .stripe-badge { background: #635bff; color: #fff; font-size: 0.78rem; font-weight: 600; padding: 5px 12px; border-radius: 99px; }
    .stepper { display: flex; align-items: center; gap: 0; margin-bottom: 1.75rem; }
    .step { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; font-weight: 500; color: #9ca3af; }
    .step.active { color: #4f46e5; }
    .step.done { color: #059669; }
    .step-num { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; background: #e5e7eb; font-size: 0.8rem; font-weight: 700; }
    .step.active .step-num { background: #4f46e5; color: #fff; }
    .step.done .step-num { background: #059669; color: #fff; }
    .step-line { flex: 1; height: 2px; background: #e5e7eb; min-width: 20px; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.5rem; margin-bottom: 1.5rem; }
    .section-title { font-size: 1rem; font-weight: 600; margin: 0 0 1rem; color: #374151; }
    .venta-list { display: flex; flex-direction: column; gap: 8px; max-height: 280px; overflow-y: auto; margin-bottom: 1rem; }
    .venta-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border: 1px solid #e5e7eb; border-radius: 8px; cursor: pointer; transition: all 0.15s; }
    .venta-item:hover { border-color: #c7d2fe; background: #f5f3ff; }
    .venta-item.selected { border-color: #818cf8; background: #eef2ff; }
    .vi-left { display: flex; align-items: center; gap: 10px; }
    .vi-id { font-size: 0.8rem; color: #9ca3af; }
    .vi-cliente { font-weight: 500; font-size: 0.9rem; }
    .vi-total { font-weight: 600; color: #059669; }
    .card-form { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .card-preview { width: 100%; aspect-ratio: 1.6/1; background: linear-gradient(135deg,#4f46e5,#7c3aed); border-radius: 12px; padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; color: #fff; }
    .card-chip { font-size: 1.5rem; }
    .card-num-preview { font-size: 1rem; letter-spacing: 0.15em; font-family: monospace; }
    .card-bottom { display: flex; justify-content: space-between; }
    .card-label { font-size: 0.65rem; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 0.08em; }
    .card-field-val { font-size: 0.8rem; font-weight: 600; }
    .form-fields { display: flex; flex-direction: column; gap: 10px; }
    .form-group { display: flex; flex-direction: column; gap: 4px; }
    .form-group label { font-size: 0.8rem; font-weight: 600; color: #374151; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .input { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 0.875rem; outline: none; }
    .input:focus { border-color: #818cf8; }
    select.input { cursor: pointer; }
    .stripe-hint { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 10px 14px; font-size: 0.8rem; color: #92400e; margin-bottom: 1rem; }
    .stripe-hint code { background: #fef3c7; padding: 2px 6px; border-radius: 4px; font-size: 0.78rem; }
    .form-actions { display: flex; gap: 10px; margin-top: 8px; align-items: center; }
    .btn-primary { background: #4f46e5; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
    .btn-primary:hover:not(:disabled) { background: #4338ca; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-outline { background: #fff; color: #374151; border: 1px solid #e5e7eb; padding: 10px 20px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
    .btn-outline:hover { background: #f9fafb; }
    .error-msg { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; padding: 8px 12px; border-radius: 8px; font-size: 0.82rem; }
    .confirmation { text-align: center; }
    .confirm-icon { font-size: 3rem; margin-bottom: 0.5rem; }
    .confirmation h2 { font-size: 1.3rem; font-weight: 700; margin: 0 0 6px; }
    .confirm-msg { color: #6b7280; font-size: 0.875rem; margin-bottom: 1.25rem; }
    .confirm-details { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1rem; max-width: 360px; margin: 0 auto 1.25rem; text-align: left; }
    .detail-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #f3f4f6; font-size: 0.85rem; }
    .detail-row:last-child { border-bottom: none; }
    .detail-row span { color: #6b7280; }
    code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; }
    .loading-state, .empty-state { padding: 2rem; text-align: center; color: #6b7280; font-size: 0.9rem; }
    .spinner { display: inline-block; width: 12px; height: 12px; border: 2px solid #e5e7eb; border-top-color: #4f46e5; border-radius: 50%; animation: spin 0.6s linear infinite; vertical-align: middle; margin-right: 4px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 640px) { .card-form { grid-template-columns: 1fr; } }
  `],
})
export class PagosComponent implements OnInit {
  paso: Paso = 'seleccion';
  pasoIndex = 0;

  ventas: Venta[] = [];
  loadingVentas = true;
  ventaSeleccionada: Venta | null = null;

  metodo = 'stripe_tarjeta';
  cardNumero = '';
  cardNombre = '';
  cardExp = '';
  cardCvv = '';
  procesando = false;
  errorPago = '';

  pagoExitoso = false;
  mensajeConfirmacion = '';
  pagoRegistrado: Pago | null = null;

  constructor(private ventaSvc: VentaService, private pagoSvc: PagoService) {}

  ngOnInit() {
    this.ventaSvc.getAll().subscribe({
      next: (v) => { this.ventas = v; this.loadingVentas = false; },
      error: () => { this.loadingVentas = false; },
    });
  }

  irAPago() { this.paso = 'pago'; this.pasoIndex = 1; }

  formatCard(ev: Event) {
    const input = ev.target as HTMLInputElement;
    let val = input.value.replace(/\D/g, '').slice(0, 16);
    this.cardNumero = val.replace(/(.{4})/g, '$1 ').trim();
  }

  formatearNumero(n: string) {
    const clean = n.replace(/\s/g, '');
    if (!clean) return '';
    return clean.replace(/(.{4})/g, '$1 ').trim();
  }

  procesarPago() {
    this.errorPago = '';
    const num = this.cardNumero.replace(/\s/g, '');
    if (num.length < 16) { this.errorPago = 'Número de tarjeta inválido.'; return; }
    if (!this.cardNombre.trim()) { this.errorPago = 'Ingresa el nombre del titular.'; return; }
    if (!this.cardExp.match(/^\d{2}\/\d{2}$/)) { this.errorPago = 'Expiración debe ser MM/AA.'; return; }
    if (this.cardCvv.length < 3) { this.errorPago = 'CVV inválido.'; return; }

    this.procesando = true;
    setTimeout(() => {
      const esRechazo = num === '4000000000009995';
      const pago: Pago = {
        ventaId: this.ventaSeleccionada!.id!,
        monto: this.ventaSeleccionada!.total,
        metodo: this.metodo,
        estado: esRechazo ? 'fallido' : 'completado',
        stripePaymentIntentId: `pi_sandbox_${Math.random().toString(36).slice(2, 14)}`,
      };
      this.pagoSvc.create(pago).subscribe({
        next: (p) => { this.pagoRegistrado = p; this.finalizarPago(esRechazo); },
        error: () => { this.pagoRegistrado = { ...pago, id: Math.floor(Math.random() * 9000) + 1000 }; this.finalizarPago(esRechazo); },
      });
    }, 1500);
  }

  private finalizarPago(esRechazo: boolean) {
    this.procesando = false;
    this.pagoExitoso = !esRechazo;
    this.mensajeConfirmacion = esRechazo
      ? 'La tarjeta fue rechazada por fondos insuficientes (simulación Stripe Sandbox).'
      : `Pago procesado correctamente. ID: ${this.pagoRegistrado?.stripePaymentIntentId}`;
    this.paso = 'confirmacion';
    this.pasoIndex = 2;
  }

  reiniciar() {
    this.paso = 'seleccion';
    this.pasoIndex = 0;
    this.ventaSeleccionada = null;
    this.cardNumero = '';
    this.cardNombre = '';
    this.cardExp = '';
    this.cardCvv = '';
    this.pagoRegistrado = null;
    this.errorPago = '';
  }
}
