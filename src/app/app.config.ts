import { ApplicationConfig,APP_INITIALIZER, PLATFORM_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { authInterceptor } from './core/interceptors/auth.interceptor';
import { provideClientHydration } from '@angular/platform-browser';
import { OAuthModule, OAuthService } from 'angular-oauth2-oidc';
import { AuthService,appInitializer } from '@core/auth.service';
// IMPORTS NECESSÁRIOS PARA OID/Keycloak
import { provideHttpClient,withInterceptors } from '@angular/common/http'; 
import { provideOAuthClient } from 'angular-oauth2-oidc'; // O provedor que faltava!
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
     //provideClientHydration(),
    provideHttpClient(
      withInterceptors([authInterceptor])
      ) , 
    provideOAuthClient(),
    OAuthService, 
    AuthService,
    OAuthModule,
    {
      provide: APP_INITIALIZER,
      useFactory: appInitializer,
      // Passa o AuthService e OAuthService para a função
      deps: [AuthService, OAuthService,PLATFORM_ID], 
      multi: true
    } // O provedor que registra o OAuthService globalmente
    ]
};
