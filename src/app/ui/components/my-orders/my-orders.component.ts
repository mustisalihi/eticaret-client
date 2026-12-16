import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MyOrderSummary } from 'src/app/contracts/order/myordersummary';
import { OrderService } from 'src/app/services/common/models/order.service';
import { MyOrderDetailDialogComponent } from './my-order-detail-dialog.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-my-orders',
    templateUrl: './my-orders.component.html',
    styleUrls: ['./my-orders.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [EmptyStateComponent, RouterLink, CurrencyPipe, DatePipe, TPipe, MatButtonModule, MatTableModule]
})
export class MyOrdersComponent implements OnInit {
  constructor(private orderService: OrderService, private dialog: MatDialog) { }

  columns = ['code', 'date', 'items', 'total', 'status', 'actions'];
  orders: MyOrderSummary[] = [];
  loading = true;

  async ngOnInit() {
    try {
      this.orders = await this.orderService.getMyOrders();
    } catch {
      this.orders = [];
    }
    this.loading = false;
  }
  details(order: MyOrderSummary) {
    this.dialog.open(MyOrderDetailDialogComponent, { data: order.id, width: "560px", maxWidth: "94vw" });
  }
}
