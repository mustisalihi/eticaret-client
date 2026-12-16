import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { AuthService } from 'src/app/services/common/auth.service';
import { SocialAuthService, SocialUser, GoogleSigninButtonDirective } from '@abacritt/angularx-social-login';
import { UserAuthService } from 'src/app/services/common/models/user-auth.service';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from 'src/app/services/ui/custom-toastr.service';
import { TokenResponse } from 'src/app/contracts/token/tokenresponse';
import { SessionService } from 'src/app/services/common/session.service';
import { PasswordFieldComponent } from '../../shared/password-field/password-field.component';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatCheckbox } from '@angular/material/checkbox';
@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule, ReactiveFormsModule, PasswordFieldComponent, GoogleSigninButtonDirective, RouterLink, TPipe, MatButtonModule, MatCardModule, MatInput, MatFormField, MatLabel, MatError, MatCheckbox]
})
export class LoginComponent extends BaseComponent {
  constructor(private userAuthService: UserAuthService, spinner: NgxSpinnerService, private authService: AuthService,
    private activatedRoute: ActivatedRoute, private router: Router, private socialAuthService: SocialAuthService,
    private formBuilder: FormBuilder, private customToastrService: CustomToastrService, private sessionService: SessionService) {
    super(spinner);
    this.socialAuthService.authState.subscribe(async (user: SocialUser) => {
      this.showSpinner(SpinnerType.ballFall);
      await this.userAuthService.googleLogin(user, () => {
        this.sessionService.remember(true);
        this.authService.identityCheck();
        this.activatedRoute.queryParams.subscribe(params => {
          const returnUrl: string = params["returnUrl"];//get returnUrl from query params
          if (returnUrl)
            this.router.navigate([returnUrl]);
          else
            this.router.navigate([""]);//navigate to home page if returnUrl does not exist
        });
        this.hideSpinner(SpinnerType.ballFall);
        this.customToastrService.message("Successfully logged in with Google Account.", "Successful Login",
        { messageType: ToastrMessageType.Success, position: ToastrPosition.TopCenter });
      });
    });
  }
  form: FormGroup;
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      usernameOrEmail: ['', Validators.required],
      password: ['', Validators.required],
      rememberMe: [true]
    });
  }
  get component(){ //property: without get it would be a method
    return this.form.controls;
  }
  submitted = false;
  async login(usernameOrEmail: string, password: string){
    this.submitted = true;
    if(this.form.invalid)
      return;

    this.showSpinner(SpinnerType.ballFall);
    const result: TokenResponse = await this.userAuthService.login(usernameOrEmail, password, () => {
      this.sessionService.remember(!!this.form.value.rememberMe);
      this.authService.identityCheck();//check identity update _isAuthenticated to true
      this.activatedRoute.queryParams.subscribe(params => {
        const returnUrl: string = params["returnUrl"];//get returnUrl from query params
        if (returnUrl)
          this.router.navigate([returnUrl]);
        else
          this.router.navigate([""]);//navigate to home page if returnUrl does not exist
      });
      this.hideSpinner(SpinnerType.ballFall);
    });
    if(result.succeeded)
      this.customToastrService.message(result.message, "Successful Login",
      { messageType: ToastrMessageType.Success, position: ToastrPosition.TopCenter });
    else
      this.customToastrService.message(result.message, "Unsuccessful Login",
      { messageType: ToastrMessageType.Error, position: ToastrPosition.TopCenter });
  }
}
