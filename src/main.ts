import { provideZoneChangeDetection, importProvidersFrom } from "@angular/core";
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';


import { SOCIAL_AUTH_CONFIG, GoogleLoginProvider, SocialAuthServiceConfig, SocialLoginModule, GoogleSigninButtonModule } from "@abacritt/angularx-social-login";
import { HTTP_INTERCEPTORS, provideHttpClient, withXhr, withInterceptorsFromDi } from "@angular/common/http";
import { HttpErrorHandlerInterceptorService } from "./app/services/common/models/http-error-handler-interceptor.service";
import { ToastrModule } from "ngx-toastr";
import { NgxSpinnerModule } from "ngx-spinner";
import { JwtModule } from "@auth0/angular-jwt";
import { provideRouter } from "@angular/router";
import { routes } from "./app/app.routes";
import { AppComponent } from "./app/app.component";


bootstrapApplication(AppComponent, {
    providers: [
        provideZoneChangeDetection(),
        provideRouter(routes),
        importProvidersFrom(BrowserModule, ToastrModule.forRoot(), NgxSpinnerModule, JwtModule.forRoot({
            config: {
                tokenGetter: () => localStorage.getItem("accessToken"),
                allowedDomains: ["localhost:7115"], //do not send the token anywhere else
            }
        }), SocialLoginModule, GoogleSigninButtonModule),
        { provide: "baseUrl", useValue: "https://localhost:7115/api", multi: true }, //central API URL
        { provide: "baseSignalUrl", useValue: "https://localhost:7115/", multi: true },
        {
            provide: SOCIAL_AUTH_CONFIG,
            useValue: {
                autoLogin: false,
                providers: [
                    {
                        id: GoogleLoginProvider.PROVIDER_ID,
                        provider: new GoogleLoginProvider("562570641320-is34c3ur51ooec7dvjkg1s82o0r3rgls.apps.googleusercontent.com")
                    }
                ]
            } as SocialAuthServiceConfig
        },
        { provide: HTTP_INTERCEPTORS, useClass: HttpErrorHandlerInterceptorService, multi: true },
        provideHttpClient(withXhr(), withInterceptorsFromDi())
    ]
})
  .catch(err => console.error(err));
