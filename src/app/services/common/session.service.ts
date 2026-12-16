import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  //a login without "remember me" ends when the browser is closed: the tokens are dropped on the next start.
  startup(): void {
    try {
      if (localStorage.getItem("sessionOnly") === "1" && !sessionStorage.getItem("sessionAlive")) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("sessionOnly");
      }
      sessionStorage.setItem("sessionAlive", "1");
    } catch { }
  }
  remember(remember: boolean): void {
    try {
      if (remember)
        localStorage.removeItem("sessionOnly");
      else
        localStorage.setItem("sessionOnly", "1");
      sessionStorage.setItem("sessionAlive", "1");
    } catch { }
  }
}
