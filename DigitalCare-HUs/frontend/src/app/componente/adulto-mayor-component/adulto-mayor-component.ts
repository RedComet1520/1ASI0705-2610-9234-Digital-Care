import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdultoMayorService } from '../../services/adulto-mayor.service';

@Component({
  selector: 'app-adulto-mayor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="seccion">
      <div class="seccion__header">
        <h2>Perfiles de Adultos Mayores</h2>
        <button class="btn btn--accent" (click)="abrirFormulario()">+ Agregar perfil</button>
      </div>

      <!-- Listado -->
      <div class="lista" *ngIf="!mostrarForm()">
        <p *ngIf="lista().length === 0" class="vacio">No hay perfiles registrados.</p>
        <div class="card-perfil" *ngFor="let a of lista()">
          <div class="card-perfil__info">
            <strong>{{ a.nombres }} {{ a.apellidos }}</strong>
            <span>{{ a.edad }} años · {{ a.estadoSalud }}</span>
            <span class="dir">{{ a.direccion }}</span>
          </div>
          <button class="btn btn--sm" (click)="editar(a)">Editar</button>
        </div>
      </div>

      <!-- Formulario US02 / US06 -->
      <div class="form-wrap" *ngIf="mostrarForm()">
        <h3>{{ editandoId() ? 'Editar perfil' : 'Agregar perfil' }}</h3>

        <div *ngIf="mensaje()" [class]="'alerta ' + (exito() ? 'alerta--ok' : 'alerta--error')">
          {{ mensaje() }}
        </div>

        <form [formGroup]="form" class="form" (ngSubmit)="onSubmit()">
          <div class="row-2">
            <label>Nombre *
              <input formControlName="nombres" placeholder="Nombre" />
              <span class="error" *ngIf="f['nombres'].touched && f['nombres'].invalid">Obligatorio</span>
            </label>
            <label>Apellido *
              <input formControlName="apellidos" placeholder="Apellido" />
              <span class="error" *ngIf="f['apellidos'].touched && f['apellidos'].invalid">Obligatorio</span>
            </label>
          </div>
          <div class="row-2">
            <label>Edad *
              <input type="number" formControlName="edad" placeholder="Edad" />
              <span class="error" *ngIf="f['edad'].touched && f['edad'].invalid">Obligatorio</span>
            </label>
            <label>Estado de salud *
              <select formControlName="estadoSalud">
                <option value="">Seleccione una opción</option>
                <option value="Saludable">Saludable</option>
                <option value="Con observaciones">Con observaciones</option>
                <option value="Requiere atención">Requiere atención</option>
                <option value="Crítico">Crítico</option>
              </select>
              <span class="error" *ngIf="f['estadoSalud'].touched && f['estadoSalud'].invalid">Obligatorio</span>
            </label>
          </div>
          <label>Dirección *
            <input formControlName="direccion" placeholder="Av. Ejemplo 123, Lima" />
            <span class="error" *ngIf="f['direccion'].touched && f['direccion'].invalid">Obligatorio</span>
          </label>
          <div class="row-3">
            <label>Departamento
              <input formControlName="departamento" placeholder="Lima" />
            </label>
            <label>Provincia
              <input formControlName="provincia" placeholder="Lima" />
            </label>
            <label>Distrito
              <input formControlName="distrito" placeholder="Miraflores" />
            </label>
          </div>
          <label>Contacto de emergencia
            <input formControlName="contactoEmergencia" placeholder="Nombre del contacto" />
          </label>
          <label>Teléfono de emergencia
            <input formControlName="telefonoEmergencia" placeholder="999 999 999" />
          </label>
          <label>Observaciones
            <textarea formControlName="observacionesGenerales" rows="3" placeholder="Notas adicionales..."></textarea>
          </label>

          <div class="acciones">
            <button type="button" class="btn btn--outline" (click)="cancelar()">Cancelar</button>
            <button type="submit" class="btn btn--accent" [disabled]="cargando()">
              {{ cargando() ? 'Guardando...' : (editandoId() ? 'Guardar cambios' : 'Agregar perfil') }}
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
    .card-perfil { display:flex; justify-content:space-between; align-items:center;
      background:var(--white); border:1px solid var(--lilac-200); border-radius:14px;
      padding:16px 20px; box-shadow:var(--shadow-soft); }
    .card-perfil__info { display:flex; flex-direction:column; gap:4px; }
    .card-perfil__info strong { font-size:1rem; color:var(--plum-800); }
    .card-perfil__info span { font-size:0.85rem; color:var(--muted); }
    .dir { font-size:0.8rem !important; }
    .form-wrap { background:var(--white); border:1px solid var(--lilac-200);
      border-radius:16px; padding:24px; box-shadow:var(--shadow-soft); }
    .form { display:flex; flex-direction:column; gap:12px; }
    .row-2 { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    .row-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; }
    label { display:flex; flex-direction:column; gap:5px; font-size:0.85rem; font-weight:600; color:var(--muted); }
    input, textarea, select { padding:10px 14px; border:1px solid var(--lilac-200); border-radius:10px;
      font-family:var(--font-body); font-size:0.9rem; outline:none; background:var(--white); }
    input:focus, textarea:focus, select:focus { border-color:var(--plum-500); }
    .error { font-size:0.75rem; color:#e53e3e; font-weight:400; }
    .alerta { padding:10px 14px; border-radius:10px; font-size:0.88rem; margin-bottom:12px; text-align:center; }
    .alerta--ok { background:#c6f6d5; color:#276749; }
    .alerta--error { background:#fed7d7; color:#9b2c2c; }
    .acciones { display:flex; gap:12px; justify-content:flex-end; margin-top:8px; }
    .btn--sm { padding:6px 14px; font-size:0.82rem; }
    .btn--outline { background:transparent; border:1px solid var(--plum-400); color:var(--plum-700); padding:10px 20px; border-radius:10px; cursor:pointer; }
    .btn--accent:disabled { opacity:0.6; cursor:not-allowed; }
  `]
})
export class AdultoMayorComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(AdultoMayorService);

  lista = signal<any[]>([]);
  mostrarForm = signal(false);
  editandoId = signal<number | null>(null);
  mensaje = signal('');
  exito = signal(false);
  cargando = signal(false);

  form: FormGroup = this.fb.group({
    nombres:               ['', Validators.required],
    apellidos:             ['', Validators.required],
    edad:                  [null, Validators.required],
    estadoSalud:           ['', Validators.required],
    direccion:             ['', Validators.required],
    departamento:          [''],
    provincia:             [''],
    distrito:              [''],
    contactoEmergencia:    [''],
    telefonoEmergencia:    [''],
    observacionesGenerales:[''],
  });

  get f() { return this.form.controls; }

  private etiquetas: Record<string, string> = {
    nombres: 'Nombre',
    apellidos: 'Apellido',
    edad: 'Edad',
    estadoSalud: 'Estado de salud',
    direccion: 'Dirección',
  };

  private camposIncompletos(): string[] {
    return Object.keys(this.form.controls)
      .filter((k) => this.form.controls[k].invalid)
      .map((k) => this.etiquetas[k] ?? k);
  }

  ngOnInit() { this.cargarLista(); }

  cargarLista() {
    this.service.listar().subscribe({ next: (data) => this.lista.set(data) });
  }

  abrirFormulario() {
    this.form.reset();
    this.editandoId.set(null);
    this.mensaje.set('');
    this.mostrarForm.set(true);
  }

  editar(adulto: any) {
    this.editandoId.set(adulto.idAdultoMayor);
    this.form.patchValue(adulto);
    this.mensaje.set('');
    this.mostrarForm.set(true);
  }

  cancelar() { this.mostrarForm.set(false); this.mensaje.set(''); }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      // US02 / US06 – Escenario 2: indicar qué datos están incompletos
      const faltantes = this.camposIncompletos();
      this.mensaje.set('Datos incompletos. Revise: ' + faltantes.join(', '));
      this.exito.set(false);
      return;
    }
    this.cargando.set(true);
    this.mensaje.set('');

    const id = this.editandoId();
    const op$ = id
      ? this.service.actualizar(id, this.form.value)  // US06
      : this.service.registrar(this.form.value);       // US02

    op$.subscribe({
      next: (res: any) => {
        this.mensaje.set(res.mensaje ?? 'Operación exitosa');
        this.exito.set(true);
        this.cargando.set(false);
        this.cargarLista();
        setTimeout(() => this.mostrarForm.set(false), 1800);
      },
      error: (err: any) => {
        const msg = id
          ? 'No se pudo guardar los cambios, intente nuevamente'
          : 'Información incompleta o inválida, por favor revise los campos';
        this.mensaje.set(err?.error?.mensaje ?? msg);
        this.exito.set(false);
        this.cargando.set(false);
      }
    });
  }
}
