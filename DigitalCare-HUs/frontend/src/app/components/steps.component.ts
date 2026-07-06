import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Step {
  title: string;
  text: string;
  icon: 'doc' | 'user' | 'check';
}

@Component({
  selector: 'app-steps',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="steps">
      <div class="container">
        <h2 class="section-title">Tu cuidador ideal en tan solo 3 pasos</h2>
        <div class="steps__grid">
          <article class="step" *ngFor="let s of steps">
            <div class="step__icon">
              <svg *ngIf="s.icon === 'doc'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M9 13h6M9 17h4" />
              </svg>
              <svg *ngIf="s.icon === 'user'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
              </svg>
              <svg *ngIf="s.icon === 'check'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .steps { background: var(--cream); padding: 84px 0; }
    .steps__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
    .step { text-align: center; padding: 14px 20px; position: relative; }
    .step__icon {
      width: 64px; height: 64px; margin: 0 auto 20px;
      display: grid; place-items: center; border-radius: 18px;
      background: var(--lilac-100); color: var(--plum-700); box-shadow: var(--shadow-soft);
    }
    .step h3 {
      font-family: var(--font-display); font-size: 1.3rem; font-weight: 600;
      color: var(--plum-800); margin-bottom: 10px;
    }
    .step p { color: var(--muted); font-size: 0.96rem; }
    @media (max-width: 900px) { .steps__grid { grid-template-columns: 1fr; } }
  `],
})
export class StepsComponent {
  steps: Step[] = [
    {
      title: '1. Contacta',
      text: 'Rellena el formulario de contacto o llámanos. Nuestros expertos en cuidados se pondrán en contacto contigo para conocer vuestra situación.',
      icon: 'doc',
    },
    {
      title: '2. Conoce',
      text: 'En base a tus necesidades te proporcionamos el perfil con más experiencia y mejor encaje entre la persona mayor y el profesional del cuidado.',
      icon: 'user',
    },
    {
      title: '3. Activa',
      text: 'Una vez seleccionado el cuidador, si la familia lo solicita, nos encargamos de preparar la documentación para empezar el servicio cuanto antes.',
      icon: 'check',
    },
  ];
}
