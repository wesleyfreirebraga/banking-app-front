import { Component,OnInit, inject } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button'; // Assumindo PrimeNG para o botão
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ButtonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
private authService = inject(AuthService);
  private router = inject(Router);
  ngOnInit() {
   if (this.authService.isLoggedIn) {
      this.router.navigate(['/dashboard']);
    }
  }
  // Função chamada pelo botão
 async login() {
    console.log('Botão de Login Clicado! Iniciando Keycloak flow...');
   await this.authService.runInitialSetupAndLogin();
  }
}

