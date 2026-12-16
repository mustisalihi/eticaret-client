import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MatDialogTitle, MatDialogContent } from '@angular/material/dialog';
import { CreateComponent } from './create/create.component';

@Component({
  selector: 'app-create-role-dialog',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatDialogTitle, MatDialogContent, CreateComponent],
  template: `
    <h2 mat-dialog-title>Create role</h2>
    <mat-dialog-content>
      <app-create (createdRole)="ref.close(true)"></app-create>
    </mat-dialog-content>
  `
})
export class CreateRoleDialogComponent {
  constructor(protected ref: MatDialogRef<CreateRoleDialogComponent>) {}
}
