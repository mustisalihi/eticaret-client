import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { CreateOrder } from 'src/app/contracts/order/createorder';
import { Observable, firstValueFrom } from 'rxjs';
import { ListOrder } from 'src/app/contracts/order/listorder';
import { SingleOrder } from 'src/app/contracts/order/singleorder';
import { CreateOrderResponse } from 'src/app/contracts/order/createorderresponse';
import { MyOrderSummary } from 'src/app/contracts/order/myordersummary';
import { MyOrderDetail } from 'src/app/contracts/order/myorderdetail';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(private httpCLientService: HttpClientService) { }

  async createOrder(order: CreateOrder): Promise<CreateOrderResponse> {
    const observable: Observable<any> = this.httpCLientService.post({
      controller: "orders"
    }, order);
    return await firstValueFrom(observable) as CreateOrderResponse;
  }
  async getMyOrders(): Promise<MyOrderSummary[]> {
    const response = await firstValueFrom(this.httpCLientService.get<{ orders: MyOrderSummary[] }>({
      controller: "orders", action: "my-orders" }));
    return response.orders;
  }
  async getMyOrderById(id: string): Promise<MyOrderDetail> {
    return await firstValueFrom(this.httpCLientService.get<MyOrderDetail>({
      controller: "orders", action: "my-orders" }, id));
  }
  async getAllOrders(page: number = 0, size: number = 5,successCallBack: () => void = () => {},
  errorCallBack: (errorMessage: string) => void = () => {}): Promise<{ totalOrderCount: number; orders: ListOrder[] }> {
    const observable: Observable<{ totalOrderCount: number; orders: ListOrder[] }> = this.httpCLientService.get({
      controller: "orders", queryString: `page=${page}&size=${size}`
    });
    const promiseData = firstValueFrom(observable);
    promiseData.then(value => successCallBack())
      .catch(error => errorCallBack(error));
    return await promiseData;
  }
  async getOrderById(id: string, successCallBack: () => void = () => {},
  errorCallBack: (errorMessage: string) => void = () => {}): Promise<SingleOrder> {
    const observable: Observable<SingleOrder> = this.httpCLientService.get<SingleOrder>({
      controller: "orders"
    }, id);
    const promiseData = firstValueFrom(observable);
    promiseData.then(value => successCallBack())
      .catch(error => errorCallBack(error));
    return await promiseData;
  }
  async completeOrder(id: string) {
    const observable: Observable<any> = this.httpCLientService.get({
      controller: "orders", action: "complete-order"
    }, id);
    await firstValueFrom(observable);
  }
}
