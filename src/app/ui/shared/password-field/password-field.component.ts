import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatLabel, MatError, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-password-field',
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './password-field.component.html',
    styleUrls: ['./password-field.component.scss'],
    imports: [FormsModule, ReactiveFormsModule, MatIcon, MatFormField, MatLabel, MatError, MatSuffix, MatInput, TPipe, MatButtonModule]
})
export class PasswordFieldComponent {
  private static counter = 0;
  @Input({ required: true }) control!: AbstractControl;
  @Input() label = '';
  @Input() placeholder = '';
  @Input() mismatch = false;
  @Input() mismatchText = '';
  @Input() requiredText = 'Password cannot be empty.';
  @Input() showStrength = false;
  @Input() autocomplete = 'current-password';
  readonly id = `pw-${PasswordFieldComponent.counter++}`;
  visible = false;

  get strength(): number {
    const value: string = this.control?.value ?? '';
    if (!value)
      return 0;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return Math.max(1, score);
  }
  get strengthKey(): string {
    return ['', 'pw.weak', 'pw.fair', 'pw.good', 'pw.strong'][this.strength];
  }
}
