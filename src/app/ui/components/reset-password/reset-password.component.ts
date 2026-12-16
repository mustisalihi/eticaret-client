import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { NotifyType, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { UserAuthService } from 'src/app/services/common/models/user-auth.service';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/form-field';
@Component({
    selector: 'app-reset-password',
    templateUrl: './reset-password.component.html',
    styleUrls: ['./reset-password.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatButtonModule, MatCardModule, MatInput, MatFormField, MatLabel]
})
export class ResetPasswordComponent extends BaseComponent {
  constructor(spinner: NgxSpinnerService, private userAuthService: UserAuthService,
    private notifyService: NotifyService) { super(spinner) }

  resetPassword(email: string) {
    this.showSpinner(SpinnerType.BallSpinClockwise);
    this.userAuthService.resetPassword(email, () => {
      this.hideSpinner(SpinnerType.BallSpinClockwise);
      this.notifyService.message("Mail is sent successfully.", {
        messageType: NotifyType.Notify, position: NotifyPosition.TopRight});
    });
  }
}