import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface MenuItem {
  label: string;
  dropdown?: string[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="nav">
      <div class="container nav__inner">
        <a class="brand" href="#">
          <span class="brand__badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </span>
          Elderly
        </a>

        <ul class="nav__menu">
          <li class="nav__item" *ngFor="let it of items">
            {{ it.label }}
            <div class="nav__dropdown" *ngIf="it.dropdown">
              <span *ngFor="let d of it.dropdown">{{ d }}</span>
            </div>
          </li>
        </ul>

        <button class="btn btn--login" routerLink="/login">Iniciar sesión</button>
      </div>
    </nav>
  `,
  styles: [`
    .nav {
      position: sticky; top: 0; z-index: 50;
      background: linear-gradient(180deg, var(--plum-800), var(--plum-700));
      backdrop-filter: blur(8px);
    }
    .nav__inner {
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px 0; color: var(--lilac-100);
    }
    .brand {
      display: flex; align-items: center; gap: 10px;
      font-family: var(--font-display); font-size: 1.4rem; font-weight: 600;
      letter-spacing: 0.3px; color: var(--white);
    }
    .brand__badge {
      display: grid; place-items: center; width: 38px; height: 38px;
      border-radius: 50%; background: var(--lilac-100); color: var(--plum-700);
    }
    .nav__menu { display: flex; gap: 6px; align-items: center; }
    .nav__item {
      position: relative; padding: 9px 16px; border-radius: 999px;
      font-size: 0.94rem; font-weight: 500; color: var(--lilac-200);
      cursor: pointer; transition: background 0.2s, color 0.2s; list-style: none;
    }
    .nav__item:hover { background: var(--plum-500); color: var(--white); }
    .nav__item:hover .nav__dropdown { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }
    .nav__dropdown {
      position: absolute; top: calc(100% + 8px); left: 50%;
      transform: translateX(-50%) translateY(8px);
      min-width: 190px; background: var(--plum-600);
      border: 1px solid var(--plum-400); border-radius: 14px; padding: 8px;
      display: flex; flex-direction: column; gap: 2px; box-shadow: var(--shadow-card);
      opacity: 0; visibility: hidden; transition: all 0.2s ease;
    }
    .nav__dropdown span { padding: 8px 14px; border-radius: 9px; font-size: 0.88rem; color: var(--lilac-100); }
    .nav__dropdown span:hover { background: var(--plum-400); color: var(--white); }
    @media (max-width: 900px) { .nav__menu { display: none; } }
  `],
})
export class NavbarComponent {
  items: MenuItem[] = [
    { label: 'Inicio' },
    { label: 'Servicios', dropdown: ['Monitoreo', 'Visitas', 'Plataforma'] },
    { label: 'Plataforma', dropdown: ['Ver historial', 'Configurar', 'Alertas'] },
    { label: 'Recursos', dropdown: ['Solicitar ayuda', 'Ver planes de servicio'] },
    { label: 'Nosotros', dropdown: ['Misión', 'Visión', 'Opiniones', 'Nuestros valores'] },
    { label: 'Contacto' },
  ];
}
