import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VisitaService } from '../../services/visita.service';
import { AdultoMayorService } from '../../services/adulto-mayor.service';

@Component({
  selector: 'app-visita',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="seccion">
      <div class="seccion__header">
        <h2>Visitas de Revisión</h2>
        <button class="btn btn--accent" (click)="abrirFormulario()" *ngIf="!mostrarForm()">+ Solicitar visita</button>
      </div>

      <!-- Listado -->
      <div class="lista" *ngIf="!mostrarForm()">
        <p *ngIf="lista().length === 0" class="vacio">No hay visitas registradas.</p>
        <div class="card-visita" *ngFor="let v of lista()">
          <div class="card-visita__top">
            <div>
              <strong>{{ v.fechaHoraProgramada | date:'dd/MM/yyyy HH:mm' }}</strong>
              <span class="estado" [class]="'estado--' + (v.estadoVisita | lowercase)">{{ v.estadoVisita }}</span>
              <span class="prioridad" *ngIf="v.prioridad">· {{ v.prioridad }}</span>
            </div>
            <button class="btn btn--mini" (click)="editar(v)">✏️ Editar</button>
          </div>
          <span class="obs">{{ v.observacionesAgenda || 'Sin observaciones' }}</span>
        </div>
      </div>

      <!-- Formulario (solicitar / editar) -->
      <div class="form-wrap" *ngIf="mostrarForm()">
        <h3>{{ modoEdicion() ? 'Modificar visita' : 'Solicitar visita de revisión' }}</h3>

        <div *ngIf="mensaje()" [class]="'alerta ' + (exito() ? 'alerta--ok' : 'alerta--error')">
          {{ mensaje() }}
        </div>

        <form [formGroup]="form" class="form" (ngSubmit)="onSubmit()">
          <label>Adulto mayor *
            <select formControlName="idAdultoMayor">
              <option value="">-- Seleccione --</option>
              <option *ngFor="let a of adultos()" [value]="a.idAdultoMayor">
                {{ a.nombres }} {{ a.apellidos }}
              </option>
            </select>
            <span class="error" *ngIf="f['idAdultoMayor'].touched && f['idAdultoMayor'].invalid">Obligatorio</span>
          </label>
          <label>Fecha y hora *
            <input type="datetime-local" formControlName="fechaHoraProgramada" />
            <span class="error" *ngIf="f['fechaHoraProgramada'].touched && f['fechaHoraProgramada'].invalid">Obligatorio</span>
          </label>
          <div class="row-2">
            <label>Duración
              <input formControlName="duracion" placeholder="Ej: 1 hora" />
            </label>
            <label>Prioridad
              <select formControlName="prioridad">
                <option value="">-- Seleccione --</option>
                <option value="ALTA">Alta</option>
                <option value="MEDIA">Media</option>
                <option value="BAJA">Baja</option>
              </select>
            </label>
          </div>

          <!-- Estado editable solo en modo edición -->
          <label *ngIf="modoEdicion()">Estado de la visita
            <select formControlName="estadoVisita">
              <option value="PENDIENTE">Pendiente</option>
              <option value="CONFIRMADA">Confirmada</option>
              <option value="REALIZADA">Realizada</option>
              <option value="CANCELADA">Cancelada</option>
            </select>
          </label>

          <label>Observaciones
            <textarea formControlName="observacionesAgenda" rows="3" placeholder="Detalles de la visita..."></textarea>
          </label>

          <div class="acciones">
            <button type="button" class="btn btn--outline" (click)="cancelar()">Cancelar</button>
            <button type="submit" class="btn btn--accent" [disabled]="cargando()">
              {{ cargando() ? 'Guardando...' : (modoEdicion() ? 'Guardar cambios' : 'Confirmar solicitud') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .seccion { padding: 24px; }
    .seccion__header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
    h2 { font-family:var(--font-display); color:var(--plum-700); }
    h3 { font-family:var(--font-display); color:var(--plum-700); margin-bottom:16px; }
    .lista { display:flex; flex-direction:column; gap:12px; }
    .vacio { color:var(--muted); font-style:italic; }
    .card-visita { background:var(--white); border:1px solid var(--lilac-200); border-radius:14px;
      padding:16px 20px; box-shadow:var(--shadow-soft); display:flex; flex-direction:column; gap:6px; }
    .card-visita__top { display:flex; justify-content:space-between; align-items:center; gap:10px; }
    .card-visita strong { color:var(--plum-800); }
    .obs { font-size:0.85rem; color:var(--muted); }
    .prioridad { font-size:0.78rem; color:var(--plum-500); margin-left:6px; font-weight:600; }
    .estado { font-size:0.78rem; padding:3px 10px; border-radius:20px; margin-left:10px; font-weight:600; }
    .estado--pendiente { background:#fefcbf; color:#744210; }
    .estado--confirmada { background:#c6f6d5; color:#276749; }
    .estado--realizada { background:#bee3f8; color:#2a4365; }
    .estado--cancelada { background:#fed7d7; color:#9b2c2c; }
    .form-wrap { background:var(--white); border:1px solid var(--lilac-200);
      border-radius:16px; padding:24px; box-shadow:var(--shadow-soft); }
    .form { display:flex; flex-direction:column; gap:12px; }
    .row-2 { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    label { display:flex; flex-direction:column; gap:5px; font-size:0.85rem; font-weight:600; color:var(--muted); }
    input, select, textarea { padding:10px 14px; border:1px solid var(--lilac-200); border-radius:10px;
      font-family:var(--font-body); font-size:0.9rem; outline:none; }
    input:focus, select:focus, textarea:focus { border-color:var(--plum-500); }
    .error { font-size:0.75rem; color:#e53e3e; font-weight:400; }
    .alerta { padding:10px 14px; border-radius:10px; font-size:0.88rem; margin-bottom:12px; text-align:center; }
    .alerta--ok { background:#c6f6d5; color:#276749; }
    .alerta--error { background:#fed7d7; color:#9b2c2c; }
    .acciones { display:flex; gap:12px; justify-content:flex-end; margin-top:8px; }
    .btn--outline { background:transparent; border:1px solid var(--plum-400); color:var(--plum-700); padding:10px 20px; border-radius:10px; cursor:pointer; }
    .btn--mini { background:var(--lilac-100); color:var(--plum-700); border:none; padding:6px 12px;
      border-radius:8px; cursor:pointer; font-size:0.8rem; font-weight:600; white-space:nowrap; }
    .btn--mini:hover { background:var(--lilac-200); }
    .btn--accent:disabled { opacity:0.6; cursor:not-allowed; }
  `]
})
export class VisitaComponent implements OnInit {
  private fb = inject(FormBuilder);
  private visitaService = inject(VisitaService);
  private adultoService = inject(AdultoMayorService);

  lista = signal<any[]>([]);
  adultos = signal<any[]>([]);
  mostrarForm = signal(false);
  modoEdicion = signal(false);
  editandoId = signal<number | null>(null);
  mensaje = signal('');
  exito = signal(false);
  cargando = signal(false);

  form: FormGroup = this.fb.group({
    idAdultoMayor:       ['', Validators.required],
    fechaHoraProgramada: ['', Validators.required],
    duracion:            [''],
    prioridad:           [''],
    estadoVisita:        ['PENDIENTE'],
    observacionesAgenda: [''],
  });

  get f() { return this.form.controls; }

  ngOnInit() {
    this.cargarLista();
    this.adultoService.listar().subscribe({ next: (d) => this.adultos.set(d) });
  }

  cargarLista() {
    this.visitaService.listar().subscribe({ next: (d) => this.lista.set(d) });
  }

  abrirFormulario() {
    this.form.reset({ estadoVisita: 'PENDIENTE' });
    this.modoEdicion.set(false);
    this.editandoId.set(null);
    this.mensaje.set('');
    this.mostrarForm.set(true);
  }

  editar(v: any) {
    this.modoEdicion.set(true);
    this.editandoId.set(v.idVisita);
    this.mensaje.set('');
    this.form.patchValue({
      idAdultoMayor: v.idAdultoMayor ?? '',
      // recortar a 'yyyy-MM-ddTHH:mm' para el input datetime-local
      fechaHoraProgramada: v.fechaHoraProgramada ? String(v.fechaHoraProgramada).substring(0, 16) : '',
      duracion: v.duracion ?? '',
      prioridad: v.prioridad ?? '',
      estadoVisita: v.estadoVisita ?? 'PENDIENTE',
      observacionesAgenda: v.observacionesAgenda ?? '',
    });
    this.mostrarForm.set(true);
  }

  cancelar() {
    this.mostrarForm.set(false);
    this.modoEdicion.set(false);
    this.editandoId.set(null);
    this.mensaje.set('');
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.mensaje.set('Por favor seleccione el adulto mayor y la fecha/hora');
      this.exito.set(false);
      return;
    }
    this.cargando.set(true);
    this.mensaje.set('');

    if (this.modoEdicion() && this.editandoId() != null) {
      // Modificar visita existente
      this.visitaService.actualizar(this.editandoId()!, this.form.value).subscribe({
        next: (res: any) => {
          this.mensaje.set(res?.mensaje ?? 'Visita actualizada correctamente.');
          this.exito.set(true);
          this.cargando.set(false);
          this.cargarLista();
          setTimeout(() => this.cancelar(), 1500);
        },
        error: (err: any) => {
          this.mensaje.set(err?.error?.mensaje ?? 'No se pudieron guardar los cambios.');
          this.exito.set(false);
          this.cargando.set(false);
        }
      });
    } else {
      // Solicitar nueva visita
      this.visitaService.solicitar(this.form.value).subscribe({
        next: (res: any) => {
          this.mensaje.set(res?.mensaje ?? 'Visita confirmada. El profesional de atención ha sido notificado.');
          this.exito.set(true);
          this.cargando.set(false);
          this.cargarLista();
          setTimeout(() => this.cancelar(), 2000);
        },
        error: (err: any) => {
          this.mensaje.set(err?.error?.mensaje ?? 'No se pudo procesar la solicitud, intente nuevamente');
          this.exito.set(false);
          this.cargando.set(false);
        }
      });
    }
  }
}
