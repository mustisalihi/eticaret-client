import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Observable, firstValueFrom } from 'rxjs';
import { CreateBasketItem } from 'src/app/contracts/basket/createbasketitem';
import { ListBasketItem } from 'src/app/contracts/basket/listbasketitem';
import { UpdateBasketItem } from 'src/app/contracts/basket/updatebasketitem';

@Injectable({
  providedIn: 'root'
})
export class BasketService {
  constructor(private httpClientService: HttpClientService) { }

  async getBasketItems(): Promise<ListBasketItem[]> {
    const observable: Observable<ListBasketItem[]> = this.httpClientService.get({
      controller: "baskets"
    });
    return await firstValueFrom(observable);
  }
  async addItemToBasket(basketItem: CreateBasketItem): Promise<void> {
    const observable: Observable<any> = this.httpClientService.post({
      controller: "baskets"
    }, basketItem);
    await firstValueFrom(observable);
  }
  async updateQuantity(basketItem: UpdateBasketItem): Promise<void> {
    const observable: Observable<any> = this.httpClientService.put({
      controller: "baskets"
    }, basketItem);
    await firstValueFrom(observable);
  }
  async RemoveBasketItem(basketItemId: string) {
    const observable: Observable<any> = this.httpClientService.delete({
      controller: "baskets"
    }, basketItemId);
    await firstValueFrom(observable);
  }
}