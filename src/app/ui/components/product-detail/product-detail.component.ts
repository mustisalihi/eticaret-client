import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductDetail } from 'src/app/contracts/product/productdetail';
import { BasketStateService } from 'src/app/services/common/basket-state.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { RecentlyViewedService } from 'src/app/services/common/recently-viewed.service';
import { WishlistService } from 'src/app/services/common/wishlist.service';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { MatIcon } from '@angular/material/icon';
import { RecentlyViewedComponent } from '../../shared/recently-viewed/recently-viewed.component';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-product-detail',
    templateUrl: './product-detail.component.html',
    styleUrls: ['./product-detail.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink, EmptyStateComponent, MatIcon, RecentlyViewedComponent, CurrencyPipe, TPipe, MatButtonModule]
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  constructor(private route: ActivatedRoute, private router: Router, private productService: ProductService,
    private basket: BasketStateService, public wishlist: WishlistService, private recent: RecentlyViewedService) { }

  product?: ProductDetail;
  selectedImage: string | null = null;
  quantity = 1;
  loading = true;
  notFound = false;
  adding = false;
  private subscription?: Subscription;

  ngOnInit(): void {
    this.subscription = this.route.paramMap.subscribe(params => this.load(params.get('id') ?? ''));
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  async load(id: string) {
    this.loading = true;
    this.notFound = false;
    try {
      const product = await this.productService.getProduct(id);
      this.product = product;
      this.selectedImage = (product.images.find(i => i.showcase) ?? product.images[0])?.path ?? null;
      this.quantity = 1;
      this.recent.add({ id: product.id, name: product.name, price: product.price, imageUrl: this.selectedImage });
    } catch {
      this.notFound = true;
    }
    this.loading = false;
  }
  change(delta: number) {
    const stock = this.product?.stock ?? 1;
    this.quantity = Math.min(Math.max(1, this.quantity + delta), Math.max(1, stock));
  }
  async add(buyNow = false) {
    if (!this.product)
      return;
    this.adding = true;
    const added = await this.basket.add(this.product.id, this.quantity);
    this.adding = false;
    if (added && buyNow)
      this.router.navigate(['/checkout']);
  }
  toggleWish() {
    if (!this.product)
      return;
    this.wishlist.toggle({ id: this.product.id, name: this.product.name, price: this.product.price, imageUrl: this.selectedImage });
  }
}
