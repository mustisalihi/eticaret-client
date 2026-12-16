import { Component, Optional, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ListBasketItem } from 'src/app/contracts/basket/listbasketitem';
import { UpdateBasketItem } from 'src/app/contracts/basket/updatebasketitem';
import { BasketStateService } from 'src/app/services/common/basket-state.service';
import { BasketService } from 'src/app/services/common/models/basket.service';
import { I18nService } from 'src/app/services/common/i18n.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-baskets',
    templateUrl: './baskets.component.html',
    styleUrls: ['./baskets.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [EmptyStateComponent, RouterLink, MatIcon, MatButtonModule, CurrencyPipe, TPipe]
})
export class BasketsComponent implements OnInit {
  //MatDialogRef exists only when the basket is opened as a drawer; the /baskets page works without it.
  constructor(public state: BasketStateService, private basketService: BasketService, private dialog: MatDialog,
    private router: Router, private i18n: I18nService, @Optional() private drawer: MatDialogRef<BasketsComponent> | null) { }

  busy = false;

  async ngOnInit() {
    await this.state.refresh();
  }
  async change(item: ListBasketItem, delta: number) {
    const quantity = Number(item.quantity) + delta;
    if (quantity < 1 || this.busy)
      return;
    this.busy = true;
    const dto = new UpdateBasketItem();
    dto.basketItemId = item.basketItemId;
    dto.quantity = quantity;
    try {
      await this.basketService.updateQuantity(dto);
      await this.state.refresh();
    } finally {
      this.busy = false;
    }
  }
  remove(item: ListBasketItem) {
    this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: this.i18n.t('basket.removeTitle'), message: this.i18n.t('basket.removeText', { name: item.name }),
        confirmText: this.i18n.t('basket.remove'), cancelText: this.i18n.t('common.cancel'), danger: true
      }
    }).afterClosed().subscribe(async confirmed => {
      if (!confirmed)
        return;
      await this.basketService.RemoveBasketItem(item.basketItemId);
      await this.state.refresh();
    });
  }
  checkout() {
    this.close();
    this.router.navigate(['/checkout']);
  }
  close() {
    this.drawer?.close();
  }
  get isDrawer(): boolean {
    return !!this.drawer;
  }
}
