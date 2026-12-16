import { SocialUser } from '@abacritt/angularx-social-login';
import { Injectable } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { TokenResponse } from 'src/app/contracts/token/tokenresponse';
import { HttpClientService } from '../http-client.service';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  constructor(private httpClientService: HttpClientService) { }

  async login(usernameOrEmail: string, password: string, callBackFunction?: () => void): Promise<TokenResponse>{
    //takes an Observable and returns a Token
    const observable: Observable<any | TokenResponse> =  this.httpClientService.post<any | TokenResponse>(
      { controller: "auth", action: "login" }, {usernameOrEmail, password});
    const tokenResponse: TokenResponse = await firstValueFrom(observable) as TokenResponse; //autherize
    if(tokenResponse.succeeded){
      localStorage.setItem("accessToken", tokenResponse.token.accessToken);
      localStorage.setItem("refreshToken", tokenResponse.token.refreshToken);
      callBackFunction();
    }
    return tokenResponse;
  }
  async googleLogin(user: SocialUser, callBackFunction?: () => void): Promise<any>{
    const observable: Observable<SocialUser | TokenResponse> = this.httpClientService.post<SocialUser | TokenResponse >({
      controller: "auth", action: "googlelogin"
    }, user);
    const tokenResponse: TokenResponse = await firstValueFrom(observable) as TokenResponse;
    if(tokenResponse){
      localStorage.setItem("accessToken", tokenResponse.token.accessToken);
      localStorage.setItem("refreshToken", tokenResponse.token.refreshToken);
    }
    callBackFunction();
  }

  async refreshTokenLogin(refreshToken: string, callBackFunction?: (state) => void): Promise<any>{
    const observable: Observable<any | TokenResponse> = this.httpClientService.post<any | TokenResponse >({
      controller: "auth", action: "refreshtokenlogin"
    }, {refreshToken: refreshToken});
    try{
      const tokenResponse: TokenResponse = await firstValueFrom(observable) as TokenResponse;
      if(tokenResponse){
        localStorage.setItem("accessToken", tokenResponse.token.accessToken);
        localStorage.setItem("refreshToken", tokenResponse.token.refreshToken);
      }
      callBackFunction(tokenResponse ? true : false);
    } catch {
      callBackFunction(false);
    }
  }
  async resetPassword(email: string, callBackFunction?: () => void) {
    const observable: Observable<any> = this.httpClientService.post({
      controller: "auth", action: "reset-password"
    }, { email: email });

    await firstValueFrom(observable);
    callBackFunction();
  }
  async verifyResetToken(resetToken: string, userId: string, callBackFunction?: () => void): Promise<boolean> {
    const observable: Observable<any> = this.httpClientService.post({
      controller: "auth", action: "verify-reset-token"}, { resetToken: resetToken, userId: userId}
    );
    const state: boolean = await firstValueFrom(observable);
    callBackFunction();
    return state;
  }
}