import { Component } from '@angular/core';
import { NavbarComponent } from '../components/navbar.component';
import { HeroComponent } from '../components/hero.component';
import { StepsComponent } from '../components/steps.component';
import { ServicesComponent } from '../components/services.component';
import { FooterComponent } from '../components/footer.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, StepsComponent, ServicesComponent, FooterComponent],
  template: `
    <app-navbar />
    <app-hero />
    <app-steps />
    <app-services />
    <app-footer />
  `,
})
export class LandingComponent {}
