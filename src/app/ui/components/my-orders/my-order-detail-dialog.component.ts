import { Component, Inject, OnInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { MyOrderDetail } from 'src/app/contracts/order/myorderdetail';
import { OrderService } from 'src/app/services/common/models/order.service';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-my-order-detail-dialog',
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
      <h2 mat-dialog-title>{{ 'orders.details' | t }}</h2>
      <mat-dialog-content>
        @if (loading()) {
          <div class="skeleton sk"></div>
        } @else if (order(); as order) {
          <div class="head">
            <strong>{{ order.orderCode }}</strong>
            <span class="chip" [class.ok]="order.completed" [class.warn]="!order.completed">
              {{ (order.completed ? 'orders.completed' : 'orders.pending') | t }}
            </span>
          </div>
          <p class="muted">{{ order.createdDate | date:'medium' }}</p>
          <p><span class="muted">{{ 'orders.address' | t }}:</span> {{ order.address }}</p>
          @if (order.description) { <p><span class="muted">{{ 'orders.note' | t }}:</span> {{ order.description }}</p> }
          <ul class="items">
            @for (item of order.basketItems; track $index) {
              <li><span>{{ item.name }} <span class="muted">× {{ item.quantity }}</span></span><span>{{ item.price * item.quantity | currency:'TRY':'symbol-narrow' }}</span></li>
            }
          </ul>
          <div class="sum"><span>{{ 'orders.total' | t }}</span><span>{{ total() | currency:'TRY':'symbol-narrow' }}</span></div>
        } @else {
          <p>{{ 'orders.notFound' | t }}</p>
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" mat-dialog-close>{{ 'orders.close' | t }}</button>
      </mat-dialog-actions>`,
    styles: [`
      .head { display: flex; align-items: center; justify-content: space-between; }
      .muted { color: var(--mat-sys-on-surface-variant); }
      .items { list-style: none; margin: 8px 0; padding: 0; }
      .items li { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--mat-sys-outline-variant); }
      .sum { display: flex; justify-content: space-between; font-weight: 600; font-size: 1.1rem; margin-top: 8px; }
      .sk { height: 160px; }
    `],
    imports: [MatDialogTitle, CdkScrollable, MatDialogContent, MatDialogActions, MatDialogClose, CurrencyPipe, DatePipe, TPipe, MatButtonModule]
})
export class MyOrderDetailDialogComponent implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) private id: string, private orderService: OrderService) { }
  order = signal<MyOrderDetail | undefined>(undefined);
  loading = signal(true);
  total = computed(() => (this.order()?.basketItems ?? []).reduce((sum, i) => sum + i.price * i.quantity, 0));

  async ngOnInit() {
    try {
      this.order.set(await this.orderService.getMyOrderById(this.id));
    } catch {
      this.order.set(undefined);
    }
    this.loading.set(false);
  }
}
