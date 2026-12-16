export class MyOrderDetail {
  id: string;
  orderCode: string;
  address: string;
  description: string;
  createdDate: Date;
  completed: boolean;
  basketItems: { name: string; price: number; quantity: number }[];
}
