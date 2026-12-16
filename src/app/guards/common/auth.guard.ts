import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from 'src/app/base/base.component';
import { _isAuthenticated } from 'src/app/services/common/auth.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from 'src/app/services/ui/custom-toastr.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private toastrService: CustomToastrService, private spinner: NgxSpinnerService) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    this.spinner.show(SpinnerType.ballFall);
    if (!_isAuthenticated) {
      const expired = !!localStorage.getItem("accessToken"); //a token is still stored, so the session ran out
      this.router.navigate(["login"], { queryParams: { returnUrl: state.url } }); //come back to the requested page after login
      this.toastrService.message(expired ? "Your session has expired. Please sign in again." : "You need to login first!",
        expired ? "Session expired" : "Unauthorized access!",
        { messageType: ToastrMessageType.Warning, position: ToastrPosition.TopCenter });
      this.spinner.hide(SpinnerType.ballFall);
      return false;
    }
    this.spinner.hide(SpinnerType.ballFall);
    return true;
  }
}
