import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing.component';
import { LoginComponent } from './componente/login-component/login-component';
import { PanelComponent } from './componente/panel-component/panel-component';
import { RegistroComponent } from './componente/registro-component/registro-component';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '',         component: LandingComponent },
  { path: 'login',    component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'panel',    component: PanelComponent, canActivate: [AuthGuard] },
  { path: '**',       redirectTo: '' },
];
