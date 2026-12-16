import { Component, Inject, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { BaseDialog } from '../base/basedialog';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { FileUploadOptions } from 'src/app/services/common/fileupload/fileupload.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { DialogService } from 'src/app/services/common/dialog.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { SpinnerType } from 'src/app/base/base.component';
import { DeleteDialogComponent, DeleteState } from '../delete-dialog/delete-dialog.component';
import { ListProductImage } from 'src/app/contracts/product/listproductimage';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { FileuploadComponent } from '../../services/common/fileupload/fileupload.component';
import { MatCard, MatCardHeader, MatCardImage, MatCardContent, MatCardActions, MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { MatIcon } from '@angular/material/icon';

@Component({
    selector: 'app-select-product-image-dialog',
    templateUrl: './select-product-image-dialog.component.html',
    styleUrls: ['./select-product-image-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatDialogTitle, CdkScrollable, MatDialogContent, FileuploadComponent, MatCard, MatCardHeader, MatCardImage, MatCardContent, MatCardActions, MatDialogActions, MatDialogClose, MatButtonModule, MatCardModule, MatIcon]
})
export class SelectProductImageDialogComponent extends BaseDialog<SelectProductImageDialogComponent> implements OnInit {

  constructor(dialogRef: MatDialogRef<SelectProductImageDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SelectProductImageState | string,
    private productService: ProductService, private spinner: NgxSpinnerService,private dialogService: DialogService
  ) { super(dialogRef) }

  @Output() options: Partial<FileUploadOptions> = {
    controller: "products",
    action: "upload",
    accept: ".png, .jpg, .jpeg, .gif",
    explanation: "Select an image for the product",
    isAdminPage: true,
    queryString: `id=${this.data}`
  };
  images: ListProductImage[];
  async ngOnInit() {
    this.spinner.show(SpinnerType.ballClipRotate);
    this.images = await this.productService.readImages(this.data as string, () => this.spinner.hide(SpinnerType.ballClipRotate));
  }
  async deleteImage(imageId: string){
    this.dialogService.openDialog({
      componentType: DeleteDialogComponent,
      data: DeleteState.Yes,
      afterClosed: async() =>{
        this.spinner.show(SpinnerType.ballClipRotate);
    await this.productService.deleteImage(this.data as string, imageId, () => {
      this.spinner.hide(SpinnerType.ballClipRotate);
      this.images = this.images.filter(image => image.id !== imageId);
    });   
      },
    });
  }
  showCase(imageId: string) {
    this.spinner.show(SpinnerType.ballFall);
    this.productService.changeShowcaseImage(imageId, this.data as string, () => {
      this.spinner.hide(SpinnerType.ballFall);
    });
  }

}
export enum SelectProductImageState {
  Close
}