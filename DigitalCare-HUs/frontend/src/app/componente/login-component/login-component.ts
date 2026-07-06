import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RequestDto } from '../../model/request-dto';
import { ResponseDto } from '../../model/response-dto';
import { LoginService } from '../../services/login-service';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="auth-wrap">
      <div class="auth-card">
        <div class="brand">
          <span class="brand__badge">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </span>
          Elderly
        </div>

        <h2>Iniciar sesión</h2>

        <form [formGroup]="loginForm" class="form" (ngSubmit)="onSubmit()">
          <label>Usuario
            <input formControlName="username" placeholder="Ingrese su usuario" />
          </label>
          <label>Contraseña
            <input type="password" formControlName="password" placeholder="Ingrese su contraseña" />
          </label>
          <button type="submit" class="btn btn--accent">Ingresar</button>
        </form>

        <p class="hint">
          ¿No tienes cuenta?
          <a class="link" (click)="irRegistro()">Crear cuenta</a>
        </p>
        <a class="volver" (click)="volver()">← Volver al inicio</a>
      </div>
    </div>
  `,
  styles: [`
    .auth-wrap { min-height:100vh; display:grid; place-items:center; padding:24px;
      background:linear-gradient(135deg,var(--plum-700),var(--plum-900)); }
    .auth-card { width:min(420px,94vw); background:var(--paper);
      border-radius:22px; padding:34px; box-shadow:var(--shadow-card); }
    .brand { display:flex; align-items:center; gap:10px; justify-content:center;
      font-family:var(--font-display); font-size:1.5rem; font-weight:600;
      color:var(--plum-800); margin-bottom:8px; }
    .brand__badge { display:grid; place-items:center; width:40px; height:40px;
      border-radius:50%; background:var(--plum-700); color:var(--lilac-100); }
    h2 { text-align:center; font-family:var(--font-display); color:var(--plum-700);
      margin-bottom:22px; font-weight:600; }
    .form { display:flex; flex-direction:column; gap:14px; }
    label { display:flex; flex-direction:column; gap:6px; font-size:0.85rem; font-weight:600; color:var(--muted); }
    input { padding:11px 14px; border:1px solid var(--lilac-200); border-radius:12px;
      font-family:var(--font-body); font-size:0.95rem; outline:none; transition:border 0.2s; }
    input:focus { border-color:var(--plum-500); }
    .btn--accent { margin-top:6px; padding:13px; width:100%; }
    .hint { text-align:center; font-size:0.82rem; color:var(--muted); margin-top:16px; }
    .link { color:var(--plum-600); cursor:pointer; font-weight:600; }
    .volver { display:block; text-align:center; margin-top:14px; font-size:0.85rem;
      color:var(--plum-600); cursor:pointer; }
    .volver:hover { color:var(--plum-800); }
  `],
})
export class LoginComponent {
  router: Router = inject(Router);
  loginForm: FormGroup;
  fb = inject(FormBuilder);
  loginService: LoginService = inject(LoginService);

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit() {
    if (localStorage.getItem('token') != null) localStorage.clear();
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const requestDto: RequestDto = new RequestDto();
      requestDto.username = this.loginForm.value.username;
      requestDto.password = this.loginForm.value.password;

      this.loginService.login(requestDto).subscribe({
        next: (data: ResponseDto): void => {
          if (data && data.roles && data.roles.length > 0)
            localStorage.setItem('rol', data.roles[0]);
          this.router.navigate(['/panel']);
        },
        error: (error: any) => {
          console.error(error);
          alert('Credenciales inválidas o servidor no disponible.');
          this.router.navigate(['/login']);
        }
      });
    } else {
      alert('Formulario no válido!');
    }
  }

  irRegistro() { this.router.navigate(['/registro']); }
  volver()     { this.router.navigate(['/']); }
}
