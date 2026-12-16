import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ListBasketItem } from 'src/app/contracts/basket/listbasketitem';
import { CreateBasketItem } from 'src/app/contracts/basket/createbasketitem';
import { AuthService } from './auth.service';
import { BasketService } from './models/basket.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../ui/custom-toastr.service';
import { I18nService } from './i18n.service';

@Injectable({
  providedIn: 'root'
})
export class BasketStateService {
  readonly items = signal<ListBasketItem[]>([]);
  readonly count = computed(() => this.items().reduce((sum, i) => sum + Number(i.quantity), 0));
  readonly total = computed(() => this.items().reduce((sum, i) => sum + i.price * Number(i.quantity), 0));

  constructor(private basketService: BasketService, private authService: AuthService, private router: Router,
    private toastr: CustomToastrService, private i18n: I18nService) { }

  async refresh(): Promise<void> {
    if (!this.authService.isAuthenticated) {
      this.items.set([]);
      return;
    }
    try {
      this.items.set(await this.basketService.getBasketItems());
    } catch {
      this.items.set([]);
    }
  }
  clear(): void {
    this.items.set([]);
  }
  async add(productId: string, quantity: number = 1): Promise<boolean> {
    if (!this.authService.isAuthenticated) {
      this.toastr.message(this.i18n.t('basket.loginFirst'), this.i18n.t('basket.title'),
        { messageType: ToastrMessageType.Warning, position: ToastrPosition.TopCenter });
      this.router.navigate(["/login"], { queryParams: { returnUrl: this.router.url } });
      return false;
    }
    try {
      const item = new CreateBasketItem();
      item.productId = productId;
      item.quantity = quantity;
      await this.basketService.addItemToBasket(item);
      await this.refresh();
      this.toastr.message(this.i18n.t('basket.added'), this.i18n.t('basket.title'),
        { messageType: ToastrMessageType.Success, position: ToastrPosition.TopCenter });
      return true;
    } catch {
      return false;
    }
  }
}
