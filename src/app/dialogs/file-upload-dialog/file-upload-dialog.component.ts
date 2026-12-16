import { Component, Inject, ChangeDetectionStrategy } from '@angular/core';
import { BaseDialog } from '../base/basedialog';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatButtonModule } from '@angular/material/button';

import { MatIcon } from '@angular/material/icon';
@Component({
    selector: 'app-file-upload-dialog',
    templateUrl: './file-upload-dialog.component.html',
    styleUrls: ['./file-upload-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatDialogTitle, CdkScrollable, MatDialogContent, MatDialogActions, MatDialogClose, MatButtonModule, MatIcon]
})
export class FileUploadDialogComponent extends BaseDialog<FileUploadDialogComponent> {
  constructor( dialogRef: MatDialogRef<FileUploadDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: FileUploadDialogState){
    super(dialogRef);
  }
}
export enum FileUploadDialogState {
  Yes,
  No
}