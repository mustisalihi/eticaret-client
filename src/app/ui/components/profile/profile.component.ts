import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from 'src/app/services/common/models/user.service';
import { I18nService } from 'src/app/services/common/i18n.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from 'src/app/services/ui/custom-toastr.service';
import { PasswordFieldComponent } from '../../shared/password-field/password-field.component';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/form-field';
@Component({
    selector: 'app-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule, ReactiveFormsModule, PasswordFieldComponent, TPipe, MatButtonModule, MatCardModule, MatInput, MatFormField, MatLabel]
})
export class ProfileComponent implements OnInit {
  constructor(private fb: FormBuilder, private userService: UserService, private toastr: CustomToastrService, private i18n: I18nService) { }

  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  userName = '';
  loading = true;
  profileSubmitted = false;
  passwordSubmitted = false;
  savingProfile = false;
  savingPassword = false;

  async ngOnInit() {
    this.profileForm = this.fb.group({
      fullname: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });
    this.passwordForm = this.fb.group({
      current: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', Validators.required]
    }, { validators: (group: AbstractControl): ValidationErrors | null =>
      group.get('password')?.value === group.get('confirm')?.value ? null : { notSame: true } });
    try {
      const me = await this.userService.getCurrentUser();
      this.userName = me.userName;
      this.profileForm.patchValue({ fullname: me.fullname, email: me.email });
    } catch { }
    this.loading = false;
  }
  async saveProfile() {
    this.profileSubmitted = true;
    if (this.profileForm.invalid)
      return;
    this.savingProfile = true;
    try {
      const result = await this.userService.updateProfile(this.profileForm.value.fullname, this.profileForm.value.email);
      this.notify(result.succeeded, result.succeeded ? this.i18n.t('profile.saved') : result.message);
    } finally {
      this.savingProfile = false;
    }
  }
  async changePassword() {
    this.passwordSubmitted = true;
    if (this.passwordForm.invalid)
      return;
    this.savingPassword = true;
    try {
      const result = await this.userService.changePassword(this.passwordForm.value.current, this.passwordForm.value.password);
      this.notify(result.succeeded, result.succeeded ? this.i18n.t('profile.passwordChanged') : result.message);
      if (result.succeeded) {
        this.passwordForm.reset();
        this.passwordSubmitted = false;
      }
    } finally {
      this.savingPassword = false;
    }
  }
  private notify(ok: boolean, message: string) {
    this.toastr.message(message, this.i18n.t('profile.title'),
      { messageType: ok ? ToastrMessageType.Success : ToastrMessageType.Error, position: ToastrPosition.TopCenter });
  }
}
