import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { HttpClientService } from 'src/app/services/common/http-client.service';
import { ListComponent } from './list/list.component';
import { DialogService } from 'src/app/services/common/dialog.service';
import { QrcodeReadingDialogComponent } from 'src/app/dialogs/qrcode-reading-dialog/qrcode-reading-dialog.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { CreateProductDialogComponent } from './create-product-dialog.component';

@Component({
    selector: 'app-products',
    templateUrl: './products.component.html',
    styleUrls: ['./products.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent, MatButtonModule, MatIcon]
})
export class ProductsComponent extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService, private httpClientService: HttpClientService, private dialogService: DialogService, private dialog: MatDialog)
  { super(spinner) }
  ngOnInit(): void {
    
  }
  @ViewChild(ListComponent) listComponents : ListComponent;
  openCreate(){
    this.dialog.open(CreateProductDialogComponent, { width: '420px' }).afterClosed().subscribe(created => {
      if (created) this.listComponents.getProducts();
    });
  }
  raedProductQRCode(){
    this.dialogService.openDialog({
      componentType: QrcodeReadingDialogComponent,
      data: null,
      options: { width: "1000px" },
      afterClosed: () => { }
    });
  }
}