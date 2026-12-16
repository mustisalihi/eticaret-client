import { MatDialogRef } from "@angular/material/dialog";

export class DeleteDialog<DialogComponent> {
  constructor(public dialogRef: MatDialogRef<DialogComponent>) { }
  closeDeleteDialog() {//automatically closes the dialog
    this.dialogRef.close();
  }
}