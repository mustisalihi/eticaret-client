import { Component, Inject, ChangeDetectionStrategy } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CardProduct } from 'src/app/contracts/product/cardproduct';
import { BasketStateService } from 'src/app/services/common/basket-state.service';
import { WishlistService } from 'src/app/services/common/wishlist.service';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-quick-view-dialog',
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './quick-view-dialog.component.html',
    styleUrls: ['./quick-view-dialog.component.scss'],
    imports: [MatIcon, RouterLink, CurrencyPipe, TPipe, MatButtonModule]
})
export class QuickViewDialogComponent {
  quantity = 1;
  adding = false;

  constructor(@Inject(MAT_DIALOG_DATA) public product: CardProduct, private ref: MatDialogRef<QuickViewDialogComponent>,
    private basket: BasketStateService, public wishlist: WishlistService) { }

  change(delta: number): void {
    this.quantity = Math.min(Math.max(1, this.quantity + delta), Math.max(1, this.product.stock));
  }
  async add(): Promise<void> {
    this.adding = true;
    const added = await this.basket.add(this.product.id, this.quantity);
    this.adding = false;
    if (added)
      this.ref.close();
  }
  toggleWish(): void {
    this.wishlist.toggle({ id: this.product.id, name: this.product.name, price: this.product.price, imageUrl: this.product.imageUrl });
  }
  close(): void {
    this.ref.close();
  }
}
