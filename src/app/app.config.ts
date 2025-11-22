import { ApplicationConfig,APP_INITIALIZER, PLATFORM_ID } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { OAuthModule, OAuthService } from 'angular-oauth2-oidc';
import { AuthService,appInitializer } from '@core/auth.service';
// IMPORTS NECESSÁRIOS PARA OID/Keycloak
import { provideHttpClient } from '@angular/common/http'; 
import { provideOAuthClient } from 'angular-oauth2-oidc'; // O provedor que faltava!
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
     //provideClientHydration(),
    provideHttpClient(),    // O OAuthService precisa do HttpClient para buscar o Discovery Document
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
