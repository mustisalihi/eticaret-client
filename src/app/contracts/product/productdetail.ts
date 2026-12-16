export class ProductDetailImage {
  id: string;
  fileName: string;
  path: string;
  showcase: boolean;
}
export class ProductDetail {
  id: string;
  name: string;
  stock: number;
  price: number;
  createdDate: Date;
  images: ProductDetailImage[];
}
