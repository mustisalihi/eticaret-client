import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent } from 'src/app/base/base.component';
import { CardProduct, toCardProduct } from 'src/app/contracts/product/cardproduct';
import { AuthService } from 'src/app/services/common/auth.service';
import { FileService } from 'src/app/services/common/models/file.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { QuickViewService } from 'src/app/services/common/quick-view.service';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { ProductRowComponent } from '../../shared/product-row/product-row.component';
import { RecentlyViewedComponent } from '../../shared/recently-viewed/recently-viewed.component';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink, MatIcon, ProductRowComponent, RecentlyViewedComponent, TPipe, MatButtonModule]
})
export class HomeComponent extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService, private productService: ProductService, private fileService: FileService,
    private quickView: QuickViewService, public authService: AuthService) {
    super(spinner);
  }
  newest: CardProduct[] = [];
  bestValue: CardProduct[] = [];
  loading = true;

  //quick links built on the product filters (the domain has no categories)
  picks = [
    { icon: 'bolt', key: 'home.pick.new', params: { sort: 'newest' } },
    { icon: 'sell', key: 'home.pick.cheap', params: { sort: 'priceAsc' } },
    { icon: 'inventory', key: 'home.pick.stock', params: { stock: 1 } },
    { icon: 'savings', key: 'home.pick.under100', params: { max: 100 } }
  ];
  steps = [
    { icon: 'search', title: 'home.step1.t', text: 'home.step1.d' },
    { icon: 'add_shopping_cart', title: 'home.step2.t', text: 'home.step2.d' },
    { icon: 'local_shipping', title: 'home.step3.t', text: 'home.step3.d' }
  ];

  async ngOnInit() {
    try {
      const baseUrl = (await this.fileService.getBaseStorageUrl()).url;
      const [latest, value] = await Promise.all([
        this.productService.listProducts(0, 10, undefined, undefined, { sortBy: 'newest' }),
        this.productService.listProducts(0, 10, undefined, undefined, { sortBy: 'priceAsc', inStockOnly: true })
      ]);
      this.newest = latest.products.map(p => toCardProduct(p, baseUrl));
      this.bestValue = value.products.map(p => toCardProduct(p, baseUrl));
    } catch { }
    this.loading = false;
  }
  openQuickView(product: CardProduct) {
    this.quickView.open(product);
  }
}
