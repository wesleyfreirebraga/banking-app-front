import { Component,inject,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DashboardService } from '../../core/services/dashboard.service';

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
private dashboardService = inject(DashboardService);
private router = inject(Router);

// Exibindo dados do usuário logado
// Variáveis para o template (inicializadas com valores seguros)
public balance: number | null = null;
  public transactions: any[] = [];
  public isLoading: boolean = true;
  public balanceVisible: boolean = true; // Estado para ocultar/mostrar saldo
 

  constructor() {

  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

/**
   * Carrega o saldo e as transações ao iniciar o componente.
   */
  async loadDashboardData(): Promise<void> {
    this.isLoading = true;
    try {
      // Obtém o saldo e armazena na variável 'balance'
      this.balance = await this.dashboardService.getAccountBalance();
      
      // Obtém as transações
      this.transactions = await this.dashboardService.getRecentTransactions();

    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
      // Aqui você trataria o erro (ex: exibir mensagem ou redirecionar para tela de erro)
      this.balance = 0;
      this.transactions = [];
    } finally {
      this.isLoading = false;
    }
  }
  /**
   * Alterna a visibilidade do saldo (para a função do botão 👁️).
   */
  public toggleVisibility(): void {
    this.balanceVisible = !this.balanceVisible;
  }
  
  /**
   * Função genérica para navegação das ações (Adicionar, Sacar, etc.).
   */
  public navigateToAction(action: string): void {
    // Aqui você implementaria a lógica de navegação real:
    // Ex: this.router.navigate(['/transacoes/adicionar']);
    console.log(`Ação solicitada: ${action}. Implementar navegação real.`);
  }

  // Métodos de ação para os cards
  public addFunds(): void {
    this.navigateToAction('Adicionar');
  }

  public withdraw(): void {
    this.navigateToAction('Sacar');
  }

  public payBill(): void {
    this.navigateToAction('Pagar Conta');
  }
}
