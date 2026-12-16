import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { BaseDialog } from '../base/basedialog';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle, MatDialogContent } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { NgxSpinnerService } from 'ngx-spinner';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { SpinnerType } from 'src/app/base/base.component';
import { QrCodeService } from 'src/app/services/common/qr-code.service';

@Component({
    selector: 'app-qrcode-dialog',
    templateUrl: './qrcode-dialog.component.html',
    styleUrls: ['./qrcode-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatDialogTitle, MatDialogContent, MatIcon]
})
export class QrcodeDialogComponent extends BaseDialog<QrcodeDialogComponent> implements OnInit {
  constructor( dialogRef: MatDialogRef<QrcodeDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: string,
    private spinner: NgxSpinnerService, private qrCodeService: QrCodeService, private domSanitizer: DomSanitizer) {
      super(dialogRef)
  }
  qrCodeSafeUrl: SafeUrl; //SafeHtml or SafeUrl
  async ngOnInit() {
    this.spinner.show(SpinnerType.ballClipRotate);
    const qrCodeBlob: Blob = await this.qrCodeService.generateQRCode(this.data); //create the qr code blob
    const url: string = URL.createObjectURL(qrCodeBlob); //create a url for the blob
    this.qrCodeSafeUrl = this.domSanitizer.bypassSecurityTrustUrl(url); //make the blob url safe with the dom sanitizer
    this.spinner.hide(SpinnerType.ballClipRotate);
  }
}