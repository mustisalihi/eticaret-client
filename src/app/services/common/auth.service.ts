import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private jwtHelper: JwtHelperService) { }
  identityCheck(){ //sets _isAuthenticated from the stored token every time it is called
    const token: string = localStorage.getItem("accessToken");
    let expired: boolean;
    try {
     expired = this.jwtHelper.isTokenExpired(token);
    } catch {
     expired = true;
    }
    _isAuthenticated = token != null && !expired;
  }
  get isAuthenticated(): boolean{//property: lets callers read the current value
    return _isAuthenticated;
  }
}
export let _isAuthenticated: boolean; //global state

//if the token exists and has not expired, the target component may render
//otherwise (no token, expired, or not a token) the user is sent to login