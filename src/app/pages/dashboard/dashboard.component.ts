import { Component,inject,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

interface KeycloakClaims {
  preferred_username: string;
  name?: string; // Opcional
  sub?: string;   // Opcional
  email?: string; // Opcional
  // ... outras propriedades que você possa precisar
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ButtonModule,CommonModule,CardModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
private authService = inject(AuthService);
private router = inject(Router);
// Exibindo dados do usuário logado
  userName: string = '';
  currentBalance: number = 0;

  constructor() {
 // 1. Usa o NOVO método público do serviço: .username
    this.userName = this.authService.username; 
  }
  ngOnInit(): void {
    this.loadUserData();
    // Exemplo: Simular carregamento do saldo real
    this.currentBalance = 5420.50; 
  }

  loadUserData(): void {
    // 1. Obtém os claims e faz um Type Assertion para a interface
    const claims = this.authService.getIdentityClaims() as KeycloakClaims | null;

    // 2. Verifica se o objeto existe E se a propriedade existe
    if (claims && claims.preferred_username) {
      // TypeScript agora sabe que preferred_username existe
      this.userName = claims.preferred_username;
    } else {
      this.userName = 'Cliente';
    }
  }

  navigateTo(route: string): void {
    console.log(`Navegando para: /${route}`);
    this.router.navigate([`/${route}`]);
  }

  logout() {
    this.authService.logout(); // Redireciona para o Keycloak para fazer logout
  }
}
