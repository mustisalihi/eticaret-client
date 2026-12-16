import { Injectable } from '@angular/core';
import { DialogPosition, MatDialog } from '@angular/material/dialog';
import { ComponentType } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  constructor(private dialog: MatDialog ) { }
  openDialog(dialogParameters: Partial<DialogParameters>): void {
    const dialogRef = this.dialog.open(dialogParameters.componentType,
      { data: dialogParameters.data, width: dialogParameters.options?.width,
        height: dialogParameters.options?.height, position: dialogParameters.options?.position
      });
    dialogRef.afterClosed().subscribe(result => {
      if(result == dialogParameters.data && typeof dialogParameters.afterClosed === 'function')
      dialogParameters.afterClosed();
    });
  }
}
export class DialogParameters {
  componentType: ComponentType<any>;//the component type of the dialog
  data: any;//the data to be passed to the dialog
  afterClosed: () => void;//function to be called after the dialog is closed
  options?: Partial<DialogOptions> = new DialogOptions();//the options for the dialog
}
export class DialogOptions {
  width?: string = "250px";
  height?: string;
  position?: DialogPosition;
}