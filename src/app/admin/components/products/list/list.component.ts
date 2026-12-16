import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatNoDataRow } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { ListProduct } from 'src/app/contracts/product/listproduct';
import { QrcodeDialogComponent } from 'src/app/dialogs/qrcode-dialog/qrcode-dialog.component';
import { SelectProductImageDialogComponent } from 'src/app/dialogs/select-product-image-dialog/select-product-image-dialog.component';
import { NotifyType, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { DialogService } from 'src/app/services/common/dialog.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { EditProductDialogComponent } from '../edit-product-dialog/edit-product-dialog.component';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { DeleteDirective } from '../../../../directives/admin/delete.directive';
import { CurrencyPipe, DatePipe } from '@angular/common';

import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
@Component({
    selector: 'app-list',
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatIcon, FormsModule, MatTable, MatSort, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatSortHeader, MatCellDef, MatCell, MatTooltip, DeleteDirective, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatNoDataRow, MatPaginator, CurrencyPipe, DatePipe, MatButtonModule, MatInput, MatFormField, MatLabel, MatPrefix]
})
export class ListComponent extends BaseComponent {

  constructor(spinner: NgxSpinnerService ,private productService : ProductService, private notify: NotifyService,
    private dialogService: DialogService, private dialog: MatDialog, private snackBar: MatSnackBar)
  { super(spinner) }
  displayedColumns: string[] = ['name', 'stock', 'price', 'createdDate', 'updatedDate', 'qrCode', 'photo', 'edit', 'delete'];
  dataSource: MatTableDataSource<ListProduct> = null;
  search = '';
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  async getProducts(){
    this.showSpinner(SpinnerType.ballFall);
    const AllProducts: {totalProductCount: number, products: ListProduct[]} = await this.productService.listProducts(
      this.paginator ? this.paginator.pageIndex : 0,this.paginator ? this.paginator.pageSize : 5,
        ()=> this.hideSpinner(SpinnerType.ballFall), errorMessage => this.notify.message(errorMessage,
          { dismissOthers: true, messageType: NotifyType.Error, position: NotifyPosition.TopRight }));
    this.dataSource = new MatTableDataSource<ListProduct>(AllProducts.products);
    this.dataSource.sort = this.sort; //sorting and search work on the page that is loaded
    this.dataSource.filter = this.search.trim().toLowerCase();
    this.paginator.length = AllProducts.totalProductCount;
  }
  async pageChanged(){
    await this.getProducts();
  }
  async ngOnInit() {
    await this.getProducts();
  }
  applyFilter(value: string) {
    this.search = value;
    if (this.dataSource)
      this.dataSource.filter = value.trim().toLowerCase();
  }
  addProductImages(id: string) {
    this.dialogService.openDialog({
      componentType: SelectProductImageDialogComponent,
      data: id,//the product that gets the image
      options: { width: "1400px" }
    });
  }
  showQRCode(productId: string) {
    this.dialogService.openDialog({
      componentType: QrcodeDialogComponent,
      data: productId,
      afterClosed: () => { }
    })
  }
  editProduct(product: ListProduct) {
    this.dialog.open(EditProductDialogComponent, { data: product, width: '620px', maxWidth: '94vw' })
      .afterClosed().subscribe(async saved => {
        if (saved) {
          await this.getProducts();
          this.snackBar.open('Product updated', 'OK', { duration: 2500 });
        }
      });
  }
}
