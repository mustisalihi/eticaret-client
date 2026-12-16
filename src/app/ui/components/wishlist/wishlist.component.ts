import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BasketStateService } from 'src/app/services/common/basket-state.service';
import { WishItem, WishlistService } from 'src/app/services/common/wishlist.service';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
@Component({
    selector: 'app-wishlist',
    templateUrl: './wishlist.component.html',
    styleUrls: ['./wishlist.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [EmptyStateComponent, RouterLink, MatIcon, CurrencyPipe, TPipe, MatButtonModule, MatCardModule]
})
export class WishlistComponent {
  constructor(public wishlist: WishlistService, private basket: BasketStateService) { }

  async add(item: WishItem) {
    await this.basket.add(item.id, 1);
  }
}
