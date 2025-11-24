import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  // 🔑 URL BASE DA SUA API (Ajuste a porta se necessário)
  private readonly apiUrl = 'http://localhost:8081/api/dashboard';

  // Injeção do HttpClient
  private http = inject(HttpClient);
  
// Simula o saldo que viria do Back-end (Mock Data)
  private mockBalance = 5450.75;
  private mockTransactions = [
    { id: 1, description: 'Pagamento de Contas', value: -120.50, date: new Date(2025, 10, 21), type: 'DEBIT' },
    { id: 2, description: 'Salário (Receita)', value: 3000.00, date: new Date(2025, 10, 15), type: 'CREDIT' },
    { id: 3, description: 'Supermercado', value: -85.90, date: new Date(2025, 10, 10), type: 'DEBIT' },
    { id: 4, description: 'Transferência Recebida', value: 500.00, date: new Date(2025, 10, 5), type: 'CREDIT' },
  ];

  constructor() { }
public getAccountBalance(): Promise<number> {
    const url = `${this.apiUrl}/balance`;
    
    // O pipe 'map' extrai apenas o valor 'balance' do objeto retornado pelo Back-end.
    // firstValueFrom converte o Observable em Promise, compatível com o seu TS.
    return firstValueFrom(
      this.http.get<{ balance: number }>(url)
        .pipe(
          // Assumindo que o Back-end retorna { balance: 5450.75 }
          // Você pode precisar ajustar o tipo de retorno aqui
           map(response => response.balance) 
        )
    );
  }

  /**
   * Obtém as últimas transações do Back-end.
   */
  public getRecentTransactions(): Promise<any[]> {
    const url = `${this.apiUrl}/transactions`;

    // Retorna o array de transações.
    return firstValueFrom(
      this.http.get<any[]>(url)
    );
  }
}

