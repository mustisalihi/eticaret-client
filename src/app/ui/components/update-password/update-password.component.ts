import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { NotifyType, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { UserAuthService } from 'src/app/services/common/models/user-auth.service';
import { UserService } from 'src/app/services/common/models/user.service';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/form-field';
@Component({
    selector: 'app-update-password',
    templateUrl: './update-password.component.html',
    styleUrls: ['./update-password.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatButtonModule, MatCardModule, MatInput, MatFormField, MatLabel]
})
export class UpdatePasswordComponent extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService, private userAuthService: UserAuthService,
    private activatedRoute: ActivatedRoute, private notifyService: NotifyService,
    private userService: UserService, private router: Router) { super(spinner)
  }
  state: any;
  ngOnInit(): void {
    this.showSpinner(SpinnerType.BallSpinClockwise)
    this.activatedRoute.params.subscribe({
      next: async params => {
        const userId: string = params["userId"];
        const resetToken: string = params["resetToken"];
        this.state = await this.userAuthService.verifyResetToken(resetToken, userId, () => {
          this.hideSpinner(SpinnerType.BallSpinClockwise);
        });
      }
    });
  }
  updatePassword(password: string, confirmPassword: string){
    this.showSpinner(SpinnerType.BallSpinClockwise);
    if (password != confirmPassword) {
      this.notifyService.message("Please verify the password.", {
        messageType: NotifyType.Error, position: NotifyPosition.TopRight});
      this.hideSpinner(SpinnerType.BallSpinClockwise);
      return;
    }
    this.activatedRoute.params.subscribe({
      next: async params => {
        const userId: string = params["userId"];
        const resetToken: string = params["resetToken"];
        await this.userService.updatePassword(userId, resetToken, password, confirmPassword, () => {
          this.notifyService.message("The password is successfully updated", {
            messageType: NotifyType.Success, position: NotifyPosition.TopCenter });
            this.router.navigate(["/login"]);
        }, error => {
        });
        this.hideSpinner(SpinnerType.BallSpinClockwise);
      }
    });
  }
}