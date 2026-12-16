import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { BaseDialog } from '../base/basedialog';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { NgxScannerQrcodeComponent } from 'ngx-scanner-qrcode';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from 'src/app/services/ui/custom-toastr.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { SpinnerType } from 'src/app/base/base.component';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-qrcode-reading-dialog',
    templateUrl: './qrcode-reading-dialog.component.html',
    styleUrls: ['./qrcode-reading-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatFormField, MatLabel, MatInput, NgxScannerQrcodeComponent, MatDialogActions, MatDialogClose, MatButtonModule]
})
export class QrcodeReadingDialogComponent extends BaseDialog<QrcodeReadingDialogComponent> implements OnInit, OnDestroy {
  constructor( dialogRef: MatDialogRef<QrcodeReadingDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: string,
  private spinner: NgxSpinnerService, private toastrService: CustomToastrService, private productService: ProductService) {
    super(dialogRef)
  }
  @ViewChild("scanner", { static: true }) scanner: NgxScannerQrcodeComponent; //scanner is variable of NgxScannerQrcodeComponent
  @ViewChild("txtName", { static: true }) txtName: ElementRef;
  @ViewChild("txtStock", { static: true }) txtStock: ElementRef;
  @ViewChild("txtPrice", { static: true }) txtPrice: ElementRef;
  ngOnInit(): void {
    this.scanner.start();
  }
  ngOnDestroy(): void {
    this.scanner.stop();
  }
  onEvent(event: { value: any; }[]){
    this.spinner.show(SpinnerType.ballClipRotate);
    const data = event[0].value;
    if(data != null && data!= ""){
      this.scanner.stop(); //stop the scanner after the first successful scan
      const qrData = JSON.parse(data); //parse the qr data as json
      const nameValue = (this.txtName.nativeElement as HTMLInputElement).value; //get the name value from the textbox
      const stockValue = (this.txtStock.nativeElement as HTMLInputElement).value;
      const priceValue = (this.txtPrice.nativeElement as HTMLInputElement).value;
      this.productService.updateProductInfo(qrData.Id, nameValue, parseInt(stockValue), parseFloat(priceValue), () => {
        this.closeDialog();
        this.toastrService.message("Product is successfully updated with QRCode", "Update Information", {
          messageType: ToastrMessageType.Success, position: ToastrPosition.TopCenter});
        this.spinner.hide(SpinnerType.ballClipRotate);
      });
    }
  }
}