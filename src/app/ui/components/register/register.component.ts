import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { User } from 'src/app/entities/user';
import { UserService } from 'src/app/services/common/models/user.service';
import { CreateUser } from 'src/app/contracts/users/createuser';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from './../../../services/ui/custom-toastr.service';
import { BaseComponent } from 'src/app/base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { PasswordFieldComponent } from '../../shared/password-field/password-field.component';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule, ReactiveFormsModule, PasswordFieldComponent, MatButtonModule, MatCardModule, MatInput, MatFormField, MatLabel, MatError]
})
export class RegisterComponent extends BaseComponent implements OnInit {
  constructor(private formBuilder: FormBuilder, private userService: UserService,
    private customToastrService: CustomToastrService, spinner: NgxSpinnerService) { super(spinner) }

  form: FormGroup;
  ngOnInit(): void {
    this.form = this.formBuilder.group({
      fullName: ["", [Validators.required, Validators.minLength(4), Validators.maxLength(20)]],
      userName: ["", [Validators.required, Validators.minLength(4), Validators.maxLength(20)]],
      email: ["", [Validators.required, Validators.email, Validators.maxLength(20)]],
      password: ["", [Validators.required]],
      confirmPassword: ["", [Validators.required]],
    }, {validators: this.passwordsMatch}); // function reference
  }
  passwordsMatch(group: AbstractControl): ValidationErrors | null {
    let pw = group.get("password").value;
    let pwConfirm = group.get("confirmPassword").value;
    return pw === pwConfirm ? null : { notSame: true };
  }
  get component(){ //property: without get it would be a method
    return this.form.controls;
  }
  submitted: boolean = false;
  async onSubmit(user: User){
    this.submitted = true;
    if(this.form.invalid)
      return;

    const result: CreateUser = await this.userService.createUser(user);
    if(result.succeeded)
      this.customToastrService.message(result.message, "Successful Creation",
      { messageType: ToastrMessageType.Success, position: ToastrPosition.BottomCenter });
    else
      this.customToastrService.message(result.message.replace(/<br>/g, '\n'), "Unsuccessful Creation",
      { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomCenter });
  }
}