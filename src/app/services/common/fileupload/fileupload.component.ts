import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgxFileDropEntry, NgxFileDropModule } from 'ngx-file-drop';
import { HttpClientService } from '../http-client.service';
import { NotifyType, NotifyPosition, NotifyService } from '../../admin/notify.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../ui/custom-toastr.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from 'src/app/base/base.component';
import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { DialogService } from '../dialog.service';
import { FileUploadDialogComponent, FileUploadDialogState } from 'src/app/dialogs/file-upload-dialog/file-upload-dialog.component';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-fileupload',
    templateUrl: './fileupload.component.html',
    styleUrls: ['./fileupload.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NgxFileDropModule, MatButtonModule]
})
export class FileuploadComponent {
  constructor( private httpClientService: HttpClientService, private notifyService: NotifyService,
    private customToastrService: CustomToastrService, private spinner: NgxSpinnerService, 
    private dialogService : DialogService) { }

  public files: NgxFileDropEntry[];
  @Input() options: Partial<FileUploadOptions>;

  public selectedFiles(files: NgxFileDropEntry[]) {
    this.files = files;
    const fileData: FormData = new FormData(); //holds all the files
    for (const file of files) {//add the files to fileData
      (file.fileEntry as FileSystemFileEntry).file((_file: File) => {
        fileData.append(_file.name, _file, file.relativePath);
      });
    }
    this.dialogService.openDialog({
      componentType: FileUploadDialogComponent,
      data: FileUploadDialogState.Yes,
      afterClosed: ()=>{
        this.spinner.show(SpinnerType.BallSpinClockwise)
          this.httpClientService.post({
            controller: this.options.controller, action: this.options.action,
            queryString: this.options.queryString, headers: new HttpHeaders({ "responseType": "blob" })
          }, fileData).subscribe(data => {
            const message: string = "Files are uploaded successfully.";
            this.spinner.hide(SpinnerType.BallSpinClockwise);
            if (this.options.isAdminPage) {//admin pages use the notify service, other pages use the toastr service
              this.notifyService.message(message,
                { dismissOthers: true, messageType: NotifyType.Success, position: NotifyPosition.BottomLeft});
            } else {
              this.customToastrService.message(message, "Successful.",
              { messageType: ToastrMessageType.Success, position: ToastrPosition.BottomLeft});
            }
          }, (errorResponse: HttpErrorResponse) => {
            const message: string = "An error occured while uploading files.";
            this.spinner.hide(SpinnerType.BallSpinClockwise)
            if (this.options.isAdminPage) {//same for errors
              this.notifyService.message(message,
                { dismissOthers: true, messageType: NotifyType.Error, position: NotifyPosition.BottomLeft });
            } else {
              this.customToastrService.message(message, "Unsuccessful.",
              { messageType: ToastrMessageType.Error, position: ToastrPosition.BottomLeft});
            }
          });
      }
    })
  }
}
export class FileUploadOptions {
  controller?: string;
  action?: string;
  queryString?: string;
  explanation?: string;
  accept?: string;
  isAdminPage?: boolean = false;
}