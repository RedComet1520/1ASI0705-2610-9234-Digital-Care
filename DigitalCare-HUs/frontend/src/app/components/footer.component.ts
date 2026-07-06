import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div>
            <h4>Elderly</h4>
            <p>El cuidado que merecen, la tranquilidad que necesitas. Acompañamos a las familias en el bienestar de las personas mayores.</p>
          </div>
          <div>
            <h4>Servicios</h4>
            <ul>
              <li>Monitoreo</li>
              <li>Visitas</li>
              <li>Plataforma</li>
              <li>Teleasistencia</li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li>contacto&#64;elderly.pe</li>
              <li>+51 999 999 999</li>
              <li>Lima, Perú</li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">© {{ year }} Elderly. Todos los derechos reservados.</div>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: var(--plum-900); color: var(--lilac-200); padding: 50px 0 26px; }
    .footer__grid {
      display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 36px; margin-bottom: 34px;
    }
    .footer h4 { font-family: var(--font-display); color: var(--white); font-size: 1.1rem; margin-bottom: 14px; }
    .footer p, .footer li { font-size: 0.9rem; color: var(--lilac-300); }
    .footer ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    .footer li:hover { color: var(--white); cursor: pointer; }
    .footer__bottom {
      border-top: 1px solid var(--plum-700); padding-top: 20px;
      text-align: center; font-size: 0.82rem; color: var(--muted);
    }
    @media (max-width: 900px) { .footer__grid { grid-template-columns: 1fr; } }
  `],
})
export class FooterComponent {
  year = new Date().getFullYear();
}
