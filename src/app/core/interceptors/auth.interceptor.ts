import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const oauthService = inject(OAuthService);

  // 1. Verifica se o Access Token é válido
  if (oauthService.hasValidAccessToken()) {
    
    // 2. Obtém o token
    const accessToken = oauthService.getAccessToken();

    // 3. Clona a requisição e adiciona o cabeçalho Authorization
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`
      }
    });
    // 4. Envia a requisição clonada (com o token) para o próximo handler
    return next(authReq);
  }

  return next(req);
};
