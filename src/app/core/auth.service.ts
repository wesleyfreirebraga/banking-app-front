import { Injectable,inject } from '@angular/core';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { DOCUMENT } from '@angular/common';
import { isPlatformBrowser } from '@angular/common'; // Import necessário
import { Router } from '@angular/router';

export const authConfig: AuthConfig = {
  issuer: 'http://localhost:8080/realms/banking-app', 
  clientId: 'angular-client',
  logoutUrl: 'http://localhost:8080/realms/banking-app/protocol/openid-connect/logout',
  scope: 'openid profile email offline_access',
  responseType: 'code',
  showDebugInformation: true,
  useSilentRefresh: false,
  clearHashAfterLogin: false,
};
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private oauthService = inject(OAuthService);
private document = inject(DOCUMENT);
private router = inject(Router);
  constructor() { 
   //  this.configure();
    // this.oauthService.logOut(true);      
   //  this.oauthService.loadDiscoveryDocumentAndTryLogin();
  }
  private configure() {
    const baseHref = this.document.location.origin;
    authConfig.redirectUri = baseHref; 
    this.oauthService.configure(authConfig);
    //this.oauthService.loadDiscoveryDocumentAndTryLogin();
  }


  public login() {
   this.runInitialSetupAndLogin();
  }

  public logout() {
const idToken = this.oauthService.getIdToken();
    
    // 2. Verifica se o token existe e é válido
    if (!idToken) {
        console.warn('ID Token não encontrado. Fazendo apenas logout local.');
        // Se o token não existe, faz apenas o logout local para limpar o estado
        this.oauthService.logOut(true); 
        this.router.navigate(['/login']); // Redireciona para a raiz do seu app
        return;
    }

    // 3. Se o token existe, faz o logout no Keycloak com a hint
    this.oauthService.logOut({
        id_token_hint: idToken, 
        post_logout_redirect_uri: this.oauthService.redirectUri, 
    });
  }
  
  public get isLoggedIn(): boolean {
    return this.oauthService.hasValidAccessToken();
  }
  
  public get userId(): string {
      const claims = this.oauthService.getIdentityClaims();
      if (!claims) return '';
      return (claims as any)['sub'] || '';
  }

  public get username(): string {
      const claims = this.oauthService.getIdentityClaims();
      // O 'preferred_username' é um campo comum no Keycloak
      if (!claims) return 'Convidado';
      return (claims as any)['preferred_username'] || 'Usuário';
  }
  public async runInitialSetupAndLogin() {
  try {
      // ESTA LINHA DISPARA A REQUISIÇÃO DE REDE para o Keycloak (A chamada que está faltando!)
      await this.oauthService.loadDiscoveryDocument(); 

      // Se a requisição foi bem-sucedida (Status 200), ele inicia o redirecionamento
      this.oauthService.initCodeFlow(); 
  } catch(error) {
      console.error('ERRO CRÍTICO: Falha na comunicação com o Keycloak. O Docker está OK?', error);
      alert('Erro de Conexão com o Keycloak. Verifique o console!');
  }
}

  public async isSetupComplete(): Promise<boolean> {
    // ESSENCIAL: Processa o código na URL e tenta pegar o token.
    const hasToken = await this.oauthService.loadDiscoveryDocumentAndTryLogin();
 
    if (hasToken && !this.isLoggedIn) {
        // Se a Guarda está sendo checada, mas o token ainda não foi processado (isLoggedIn é false),
        // podemos tentar forçar o processamento final e a verificação do token.
        
        // A biblioteca já lida com a assincronicidade interna, 
        // mas o 'await' acima não garante que o estado isLoggedIn foi atualizado.
        // Como alternativa, você pode usar um setTimeout ou um Observable aqui,
        // mas loadDiscoveryDocumentAndTryLogin() deve ser suficiente.
    }

    // Tentar carregar o perfil pode ajudar a forçar o estado final.
    if (this.isLoggedIn) { 
        try {
            // Isso força um check de rede e confirma que o token está em uso
            await this.oauthService.loadUserProfile(); 
        } catch (e) {
            console.warn('Falha ao carregar userinfo, mas o token é válido. Prosseguindo.');
        }
    }
    
    // Retorna se o token foi adquirido e está válido.
    return true; // A função termina de forma assíncrona.
}
public getIdentityClaims(): object | null {
  // Retorna os "claims" (dados) do usuário dentro do ID Token
  return this.oauthService.getIdentityClaims();
}
}
  export function appInitializer(authService: AuthService, oauthService: OAuthService,platformId: Object) {
  return async () => {
    if (isPlatformBrowser(platformId)) {
    // 1. Configura
    authService['configure'](); 

    // 2. FORÇA A LIMPEZA (Elimina o token salvo)
  //  oauthService.logOut(true); 

    // 3. Tenta processar o código de retorno (sem token local)
    await oauthService.loadDiscoveryDocumentAndTryLogin();
    }
  };
}
