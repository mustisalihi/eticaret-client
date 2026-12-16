import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpStatusCode } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../ui/custom-toastr.service';
import { UserAuthService } from './user-auth.service';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from 'src/app/base/base.component';

@Injectable({
  providedIn: 'root'
})//must implement HttpInterceptor to act as an interceptor
export class HttpErrorHandlerInterceptorService implements HttpInterceptor {
  constructor(private toastrService: CustomToastrService, private userAuthService: UserAuthService, private router: Router, private spinner: NgxSpinnerService) { }
  //every request goes through this interceptor. req: the request, next: the rest of the pipeline
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    //handle the error (catchError) if the request fails
    return next.handle(req).pipe(catchError(error => {
      switch(error.status){
        case HttpStatusCode.Unauthorized://401
          this.userAuthService.refreshTokenLogin(localStorage.getItem("refreshToken"), (state) => {
            if(!state){
              const url = this.router.url;
              if (url == "/products"){
                this.toastrService.message("You must have an account in order to add a product into the basket", "Account required",
                { messageType: ToastrMessageType.Warning, position: ToastrPosition.TopRight });
              } else {
                this.toastrService.message("You are unauthorized for this operation.", "Unauthorized Error",
                { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomFullWidth });
              }
            }
          }).then(data => {
            this.toastrService.message("You are unauthorized for this operation.", "Unauthorized Error",
              { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomFullWidth });
          }); //instead of async, we used then.
          break;
        case HttpStatusCode.InternalServerError://500
          this.toastrService.message("Cannot access to the server.", "Server Error",
          { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomFullWidth });
          break;
        case HttpStatusCode.BadRequest://400
          this.toastrService.message("Invalid Request is made.", "Bad Request Error",
          { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomFullWidth });
          break;
        case HttpStatusCode.NotFound://404
          this.toastrService.message("Requested page not found.", "Not Found Error",
          { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomFullWidth });
          break;
        default://default case
          this.toastrService.message("Unexpected error has occured.", "Unexpected Error",
          { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomFullWidth });
          break;
      }
      this.spinner.hide(SpinnerType.BallSpinClockwise);
      return of(error); //OperatorFunction: lets us handle the error
    }));
  }
}