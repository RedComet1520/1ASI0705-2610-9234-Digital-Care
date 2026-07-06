import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  label: string;
  img: string;
  items: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="services">
      <div class="container">
        <div class="services__head">
          <h2>Servicios Elderly</h2>
          <p>"El cuidado que merecen, la tranquilidad que necesitas."</p>
          <button class="btn btn--accent">Contacta ahora</button>
        </div>
        <div class="services__grid">
          <article class="scard" *ngFor="let s of services">
            <div class="scard__label">{{ s.label }}</div>
            <div class="scard__body">
              <img class="scard__img" [src]="s.img" [alt]="s.label" />
              <ul>
                <li *ngFor="let i of s.items">{{ i }}</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .services {
      position: relative; padding: 90px 0; color: var(--white);
      background:
        linear-gradient(180deg, rgba(46,37,69,0.82), rgba(58,47,87,0.9)),
        url('/assets/services.svg') center/cover;
    }
    .services__head { text-align: center; margin-bottom: 14px; }
    .services__head h2 { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 2.8rem); font-weight: 600; }
    .services__head p {
      font-family: var(--font-display); font-style: italic; color: var(--lilac-200);
      font-size: 1.15rem; margin: 10px 0 26px;
    }
    .services__head .btn--accent { margin-bottom: 50px; }
    .services__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
    .scard {
      background: rgba(58,47,87,0.6); border: 1px solid rgba(178,154,214,0.25);
      border-radius: 20px; overflow: hidden; box-shadow: var(--shadow-card);
      transition: transform 0.25s, border-color 0.25s;
    }
    .scard:hover { transform: translateY(-8px); border-color: var(--lilac-300); }
    .scard__label {
      background: linear-gradient(90deg, var(--plum-500), var(--plum-400));
      text-align: center; font-family: var(--font-display); font-weight: 600;
      font-size: 1.25rem; padding: 16px;
    }
    .scard__body { display: flex; gap: 16px; padding: 22px; align-items: center; }
    .scard__img {
      width: 92px; height: 92px; flex-shrink: 0; border-radius: 50%;
      object-fit: cover; border: 3px solid var(--lilac-300);
    }
    .scard__body ul { list-style: none; display: flex; flex-direction: column; gap: 6px; }
    .scard__body li { position: relative; padding-left: 18px; font-size: 0.9rem; color: var(--lilac-100); }
    .scard__body li::before {
      content: ''; position: absolute; left: 0; top: 9px;
      width: 7px; height: 7px; border-radius: 50%; background: var(--accent);
    }
    @media (max-width: 900px) { .services__grid { grid-template-columns: 1fr; } }
  `],
})
export class ServicesComponent {
  services: Service[] = [
    {
      label: 'Monitoreo',
      img: 'assets/care1.svg',
      items: ['Cuidadores a domicilio', 'Cuidadores SAD por horas', 'Cuidadores internos a domicilio', 'Teleasistencia'],
    },
    {
      label: 'Visitas',
      img: 'assets/care2.svg',
      items: ['Visitas de emergencia', 'Visitas programadas', 'Visitas de seguimiento médico', 'Visitas de acompañamiento'],
    },
    {
      label: 'Plataforma',
      img: 'assets/care3.svg',
      items: ['Agenda y recordatorios personalizados', 'Monitoreo remoto', 'Conexión con profesionales de salud', 'Red de apoyo familiar'],
    },
  ];
}
