import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatNoDataRow } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { ListOrder } from 'src/app/contracts/order/listorder';
import { OrderDetailDialogComponent } from 'src/app/dialogs/order-detail-dialog/order-detail-dialog.component';
import { DialogService } from 'src/app/services/common/dialog.service';
import { OrderService } from 'src/app/services/common/models/order.service';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatTooltip } from '@angular/material/tooltip';
type StatusFilter = 'all' | 'pending' | 'completed';

@Component({
    selector: 'app-list',
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatIcon, FormsModule, MatTable, MatSort, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatSortHeader, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatNoDataRow, MatPaginator, CurrencyPipe, DatePipe, MatButtonModule, MatInput, MatFormField, MatLabel, MatPrefix, MatButtonToggleModule, MatTooltip]
})
export class ListComponent extends BaseComponent {
  constructor(spinner: NgxSpinnerService ,private orderService : OrderService,
    private dialogService: DialogService) { super(spinner) }
  displayedColumns: string[] = ['orderCode', 'userName', 'totalPrice', 'createdDate', 'completed', 'info'];
  dataSource: MatTableDataSource<ListOrder> = null;
  search = '';
  status: StatusFilter = 'all';
  readonly statuses: { value: StatusFilter, label: string }[] = [
    { value: 'all', label: 'All' }, { value: 'pending', label: 'Pending' }, { value: 'completed', label: 'Completed' }
  ];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  async getOrders(){
    this.showSpinner(SpinnerType.ballFall);
    const AllOrders: {totalOrderCount: number, orders: ListOrder[]} = await this.orderService.getAllOrders(this.paginator ? this.paginator.pageIndex : 0, this.paginator ? this.paginator.pageSize : 5, ()=> this.hideSpinner(SpinnerType.ballFall));
    this.dataSource = new MatTableDataSource<ListOrder>(AllOrders.orders);
    this.dataSource.sort = this.sort; //sorting and filters work on the page that is loaded
    this.dataSource.filterPredicate = (order, filter) => {
      const f = JSON.parse(filter) as { status: StatusFilter, text: string };
      if (f.status === 'completed' && !order.completed) return false;
      if (f.status === 'pending' && order.completed) return false;
      return !f.text || `${order.orderCode} ${order.userName}`.toLowerCase().includes(f.text);
    };
    this.applyFilter();
    this.paginator.length = AllOrders.totalOrderCount;
  }
  applyFilter() {
    if (this.dataSource)
      this.dataSource.filter = JSON.stringify({ status: this.status, text: this.search.trim().toLowerCase() });
  }
  setStatus(status: StatusFilter) {
    this.status = status;
    this.applyFilter();
  }
  async pageChanged(){
    await this.getOrders();
  }
  async ngOnInit() {
    await this.getOrders();
  }
  showInfo(id : string){
    this.dialogService.openDialog({
      componentType: OrderDetailDialogComponent,
      data: id,
      options:{ width: "800px" }
    });
  }
}
