import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MatDialogTitle, MatDialogContent } from '@angular/material/dialog';
import { CreateComponent } from './create/create.component';

@Component({
  selector: 'app-create-product-dialog',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatDialogTitle, MatDialogContent, CreateComponent],
  template: `
    <h2 mat-dialog-title>Create product</h2>
    <mat-dialog-content>
      <app-create (addedProduct)="ref.close(true)"></app-create>
    </mat-dialog-content>
  `
})
export class CreateProductDialogComponent {
  constructor(protected ref: MatDialogRef<CreateProductDialogComponent>) {}
}
