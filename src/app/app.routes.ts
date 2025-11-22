import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { authGuard } from './core/guards/auth.guard'; // Importe o guarda
export const routes: Routes = [
// Rota de Login (Não protegida)
  { path: 'login', component: LoginComponent },
  // Rota do Dashboard (PROTEGIDA pelo AuthGuard)
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard] // <--- APLICAÇÃO DO GUARDA
  },
  // Redirecionamento inicial para o Dashboard
  { path: '', component: LoginComponent, pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
  ];