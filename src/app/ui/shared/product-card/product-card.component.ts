import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { CardProduct } from 'src/app/contracts/product/cardproduct';
import { BasketStateService } from 'src/app/services/common/basket-state.service';
import { WishlistService } from 'src/app/services/common/wishlist.service';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-product-card',
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './product-card.component.html',
    styleUrls: ['./product-card.component.scss'],
    imports: [RouterLink, MatIcon, CurrencyPipe, TPipe, MatButtonModule]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: CardProduct;
  @Output() quickView = new EventEmitter<CardProduct>();
  adding = false;

  constructor(public wishlist: WishlistService, private basket: BasketStateService) { }

  async add(): Promise<void> {
    this.adding = true;
    await this.basket.add(this.product.id, 1);
    this.adding = false;
  }
  toggleWish(): void {
    this.wishlist.toggle({ id: this.product.id, name: this.product.name, price: this.product.price, imageUrl: this.product.imageUrl });
  }
}
