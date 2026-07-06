import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login-service';
import { AdultoMayorComponent } from '../adulto-mayor-component/adulto-mayor-component';
import { VisitaComponent } from '../visita-component/visita-component';
import { GraficoUsuariosComponent } from '../grafico-usuarios-component/grafico-usuarios-component';

type Tab = 'inicio' | 'adultos' | 'visitas' | 'estadisticas';

@Component({
  selector: 'app-panel-component',
  standalone: true,
  imports: [CommonModule, AdultoMayorComponent, VisitaComponent, GraficoUsuariosComponent],
  template: `
    <div class="panel">
      <div class="panel__bar">
        <span class="brand">Elderly · Panel</span>
        <button class="btn btn--login" (click)="logout()">Cerrar sesión</button>
      </div>

      <!-- Tabs de navegación -->
      <nav class="tabs">
        <button [class.active]="tab() === 'inicio'"  (click)="tab.set('inicio')">Inicio</button>
        <button [class.active]="tab() === 'adultos'" (click)="tab.set('adultos')">Perfiles Adultos</button>
        <button [class.active]="tab() === 'visitas'" (click)="tab.set('visitas')">Visitas</button>
        <button [class.active]="tab() === 'estadisticas'" (click)="tab.set('estadisticas')">Estadísticas</button>
      </nav>

      <!-- Contenido -->
      <div class="panel__body">
        <!-- Tab Inicio -->
        <ng-container *ngIf="tab() === 'inicio'">
          <h1>Bienvenido 👋</h1>
          <p>Sesión iniciada correctamente.</p>
          <div class="card">
            <h3>Sesión actual</h3>
            <ul>
              <li><b>Rol:</b> {{ rol() || '—' }}</li>
              <li><b>Token:</b> <code class="tok">{{ tokencorto() }}</code></li>
            </ul>
          </div>
          <div class="card accesos">
            <h3>Accesos rápidos</h3>
            <div class="btns">
              <button class="btn btn--accent" (click)="tab.set('adultos')">👤 Gestionar adultos mayores</button>
              <button class="btn btn--accent" (click)="tab.set('visitas')">📅 Solicitar visita</button>
              <button class="btn btn--accent" (click)="tab.set('estadisticas')">📊 Ver estadísticas</button>
            </div>
          </div>
        </ng-container>

        <!-- Tab US02 / US06: Adultos Mayores -->
        <ng-container *ngIf="tab() === 'adultos'">
          <app-adulto-mayor></app-adulto-mayor>
        </ng-container>

        <!-- Tab US03: Visitas -->
        <ng-container *ngIf="tab() === 'visitas'">
          <app-visita></app-visita>
        </ng-container>

        <!-- Tab: Estadísticas (gráfico de usuarios) -->
        <ng-container *ngIf="tab() === 'estadisticas'">
          <app-grafico-usuarios></app-grafico-usuarios>
        </ng-container>
      </div>
    </div>
  `,
  styles: [`
    .panel { min-height:100vh; background:var(--cream); }
    .panel__bar { display:flex; justify-content:space-between; align-items:center;
      padding:16px 28px; background:linear-gradient(180deg,var(--plum-800),var(--plum-700)); }
    .panel__bar .brand { font-family:var(--font-display); color:var(--white); font-size:1.2rem; font-weight:600; }
    .tabs { display:flex; gap:4px; padding:12px 28px; background:var(--white);
      border-bottom:1px solid var(--lilac-200); }
    .tabs button { padding:8px 20px; border:none; border-radius:8px; cursor:pointer;
      font-family:var(--font-body); font-size:0.9rem; color:var(--muted); background:transparent; }
    .tabs button.active { background:var(--plum-700); color:var(--white); font-weight:600; }
    .panel__body { width:min(820px,96vw); margin:32px auto; }
    h1 { font-family:var(--font-display); color:var(--plum-800); margin-bottom:8px; }
    .card { background:var(--white); border:1px solid var(--lilac-200);
      border-radius:16px; padding:22px; margin-top:22px; box-shadow:var(--shadow-soft); }
    .card h3 { font-family:var(--font-display); color:var(--plum-700); margin-bottom:12px; }
    ul { list-style:none; display:flex; flex-direction:column; gap:8px; }
    code { background:var(--lilac-100); padding:2px 6px; border-radius:6px; word-break:break-all; }
    .tok { font-size:0.78rem; }
    .accesos .btns { display:flex; gap:12px; flex-wrap:wrap; }
  `]
})
export class PanelComponent {
  private router = inject(Router);
  private loginService = inject(LoginService);

  tab = signal<Tab>('inicio');
  rol = signal<string | null>(localStorage.getItem('rol'));

  tokencorto(): string {
    const t = this.loginService.getToken();
    return t ? t.substring(0, 32) + '…' : '—';
  }

  logout(): void {
    this.loginService.logout();
    this.router.navigate(['/']);
  }
}
