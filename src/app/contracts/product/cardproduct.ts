import { ListProduct } from './listproduct';

export interface CardProduct {
  id: string;
  name: string;
  price: number;
  stock: number;
  imageUrl: string | null;
}

export function toCardProduct(p: ListProduct, baseUrl: string): CardProduct {
  const images = p.productImageFiles ?? [];
  const image = images.find(i => i.showcase) ?? images[0];
  return { id: p.id, name: p.name, price: p.price, stock: p.stock, imageUrl: image ? `${baseUrl}/${image.path}` : null };
}
