import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <header class="hero">
      <div class="hero__search fade-up d1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input type="text" placeholder="Barra de búsqueda" aria-label="Buscar" />
      </div>

      <h1 class="hero__quote fade-up d2">
        "El cuidado que merecen, la tranquilidad que necesitas."
      </h1>

      <div class="hero__cta fade-up d3">
        <button class="btn btn--accent">Conócenos ahora</button>
      </div>
    </header>
  `,
  styles: [`
    .hero {
      position: relative; min-height: 78vh;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; padding: 70px 0 90px; overflow: hidden; color: var(--white);
      background:
        linear-gradient(180deg, rgba(46,37,69,0.62), rgba(46,37,69,0.78)),
        url('/assets/hero.svg') center/cover;
    }
    .hero__search {
      display: flex; align-items: center; gap: 12px; width: min(620px, 88vw);
      background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.35);
      backdrop-filter: blur(6px); padding: 14px 22px; border-radius: 999px; margin-bottom: 42px;
    }
    .hero__search input {
      flex: 1; background: transparent; border: none; outline: none;
      color: var(--white); font-family: var(--font-body); font-size: 1rem;
    }
    .hero__search input::placeholder { color: rgba(255,255,255,0.7); }
    .hero__quote {
      max-width: 820px; font-family: var(--font-display); font-style: italic;
      font-size: clamp(1.6rem, 4.2vw, 3rem); font-weight: 500; line-height: 1.25;
      background: linear-gradient(120deg, rgba(114,87,163,0.85), rgba(90,68,134,0.85));
      border: 1px solid rgba(255,255,255,0.18); padding: 28px 40px;
      border-radius: 22px; box-shadow: var(--shadow-card);
    }
    .hero__cta { margin-top: 36px; }
    @media (max-width: 900px) { .hero { min-height: 70vh; } }
  `],
})
export class HeroComponent {}
