import { CanActivateFn,Router } from '@angular/router';
import { AuthService } from '../auth.service';

import { inject } from '@angular/core';
export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const loginSucceeded = await authService.isSetupComplete();
 // 1. AGUARDA a inicialização e o processamento do token
//  await authService.isSetupComplete();
  
// 2. Verifica o status SOMENTE após o processamento.
 if (loginSucceeded) { 
    return true; 
  }

  // 3. Se não logado, redireciona para a tela de login.
  return router.navigate(['/login']);
};


