import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="auth-wrap">
      <div class="auth-card">
        <div class="brand">
          <span class="brand__badge">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>
            </svg>
          </span>
          Elderly
        </div>

        <h2>Crear cuenta</h2>

        <div *ngIf="mensaje" [class]="'alerta ' + (exito ? 'alerta--ok' : 'alerta--error')">
          {{ mensaje }}
        </div>

        <form [formGroup]="form" class="form" (ngSubmit)="onSubmit()">
          <div class="row-2">
            <label>Nombre *
              <input formControlName="nombres" placeholder="Tu nombre" />
              <span class="error" *ngIf="f['nombres'].touched && f['nombres'].invalid">Campo obligatorio</span>
            </label>
            <label>Apellido *
              <input formControlName="apellidos" placeholder="Tu apellido" />
              <span class="error" *ngIf="f['apellidos'].touched && f['apellidos'].invalid">Campo obligatorio</span>
            </label>
          </div>
          <label>Email *
            <input type="email" formControlName="email" placeholder="correo@ejemplo.com" />
            <span class="error" *ngIf="f['email'].touched && f['email'].invalid">Email válido obligatorio</span>
          </label>
          <label>Teléfono *
            <input formControlName="telefono" placeholder="999 999 999" />
            <span class="error" *ngIf="f['telefono'].touched && f['telefono'].invalid">Campo obligatorio</span>
          </label>
          <label>Contraseña *
            <input type="password" formControlName="passwordHash" placeholder="Mínimo 6 caracteres" />
            <span class="error" *ngIf="f['passwordHash'].touched && f['passwordHash'].invalid">Mínimo 6 caracteres</span>
          </label>
          <label>Ubicación *
            <input formControlName="ubicacion" placeholder="Lima, Perú" />
            <span class="error" *ngIf="f['ubicacion'].touched && f['ubicacion'].invalid">Campo obligatorio</span>
          </label>

          <button type="submit" class="btn btn--accent" [disabled]="cargando">
            {{ cargando ? 'Registrando...' : 'Crear cuenta' }}
          </button>
        </form>

        <p class="hint">¿Ya tienes cuenta? <a (click)="irLogin()" class="link">Inicia sesión</a></p>
        <a class="volver" (click)="volver()">← Volver al inicio</a>
      </div>
    </div>
  `,
  styles: [`
    .auth-wrap { min-height:100vh; display:grid; place-items:center; padding:24px;
      background:linear-gradient(135deg,var(--plum-700),var(--plum-900)); }
    .auth-card { width:min(480px,94vw); background:var(--paper);
      border-radius:22px; padding:34px; box-shadow:var(--shadow-card); }
    .brand { display:flex; align-items:center; gap:10px; justify-content:center;
      font-family:var(--font-display); font-size:1.5rem; font-weight:600;
      color:var(--plum-800); margin-bottom:8px; }
    .brand__badge { display:grid; place-items:center; width:40px; height:40px;
      border-radius:50%; background:var(--plum-700); color:var(--lilac-100); }
    h2 { text-align:center; font-family:var(--font-display); color:var(--plum-700);
      margin-bottom:20px; font-weight:600; }
    .form { display:flex; flex-direction:column; gap:12px; }
    .row-2 { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    label { display:flex; flex-direction:column; gap:5px; font-size:0.85rem;
      font-weight:600; color:var(--muted); }
    input { padding:10px 14px; border:1px solid var(--lilac-200); border-radius:12px;
      font-family:var(--font-body); font-size:0.95rem; outline:none; transition:border 0.2s; }
    input:focus { border-color:var(--plum-500); }
    .error { font-size:0.75rem; color:#e53e3e; font-weight:400; }
    .btn--accent { margin-top:6px; padding:13px; width:100%; }
    .btn--accent:disabled { opacity:0.6; cursor:not-allowed; }
    .alerta { padding:10px 14px; border-radius:10px; font-size:0.88rem;
      margin-bottom:12px; text-align:center; }
    .alerta--ok { background:#c6f6d5; color:#276749; }
    .alerta--error { background:#fed7d7; color:#9b2c2c; }
    .hint { text-align:center; font-size:0.82rem; color:var(--muted); margin-top:14px; }
    .link { color:var(--plum-600); cursor:pointer; }
    .volver { display:block; text-align:center; margin-top:10px; font-size:0.85rem;
      color:var(--plum-600); cursor:pointer; }
    .volver:hover { color:var(--plum-800); }
  `]
})
export class RegistroComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private usuarioService = inject(UsuarioService);

  form: FormGroup = this.fb.group({
    nombres:      ['', Validators.required],
    apellidos:    ['', Validators.required],
    email:        ['', [Validators.required, Validators.email]],
    telefono:     ['', Validators.required],
    passwordHash: ['', [Validators.required, Validators.minLength(6)]],
    ubicacion:    ['', Validators.required],
  });

  mensaje = '';
  exito = false;
  cargando = false;

  get f() { return this.form.controls; }

  private etiquetas: Record<string, string> = {
    nombres: 'Nombre',
    apellidos: 'Apellido',
    email: 'Email',
    telefono: 'Teléfono',
    passwordHash: 'Contraseña',
    ubicacion: 'Ubicación',
  };

  private camposIncompletos(): string[] {
    return Object.keys(this.form.controls)
      .filter((k) => this.form.controls[k].invalid)
      .map((k) => this.etiquetas[k] ?? k);
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      // US01 – Escenario 2: indicar qué datos están incompletos
      const faltantes = this.camposIncompletos();
      this.mensaje = 'Datos incompletos. Revise: ' + faltantes.join(', ');
      this.exito = false;
      return;
    }
    this.cargando = true;
    this.mensaje = '';

    this.usuarioService.registrar(this.form.value).subscribe({
      next: (res: any) => {
        // US01 – Escenario 1
        this.mensaje = res.mensaje ?? 'Registrado satisfactoriamente';
        this.exito = true;
        this.cargando = false;
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err: any) => {
        this.mensaje = err?.error?.mensaje ?? 'Por favor complete todos los campos obligatorios';
        this.exito = false;
        this.cargando = false;
      }
    });
  }

  irLogin() { this.router.navigate(['/login']); }
  volver()  { this.router.navigate(['/']); }
}
