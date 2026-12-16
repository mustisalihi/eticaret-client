import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { CreateProduct } from 'src/app/contracts/product/createproduct';
import { HttpErrorResponse } from '@angular/common/http';
import { ListProduct } from 'src/app/contracts/product/listproduct';
import { Observable, firstValueFrom } from 'rxjs';
import { ListProductImage } from 'src/app/contracts/product/listproductimage';
import { ProductFilter } from 'src/app/contracts/product/productfilter';
import { ProductDetail } from 'src/app/contracts/product/productdetail';
import { ProductSuggestion } from 'src/app/contracts/product/productsuggestion';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private httpClientService: HttpClientService) { }

  createProduct(Product: CreateProduct, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void ){
    this.httpClientService.post({ controller: "products"}, Product).subscribe({
        next: (result) => { successCallBack?.() },
        error: (errorResponse: HttpErrorResponse) => {
            const _error: Array<{ key: string, value: Array<string> }> = errorResponse.error;
            let message = "";
            _error.forEach((v, index) => {
                v.value.forEach((_v, _index) => {
                    message += `${_v}<br>`;
                });
            });
            errorCallBack?.(message);
        }
    });
  }
  async listProducts(page: number = 0, size: number = 5, successCallBack?: () => void,
    errorCallBack?: (errorMessage: string) => void, filter?: ProductFilter): Promise<{totalProductCount: number, products: ListProduct[]}> {
    const query = new URLSearchParams({ page: String(page), size: String(size) });
    if (filter?.search) query.set("search", filter.search);
    if (filter?.minPrice != null) query.set("minPrice", String(filter.minPrice));
    if (filter?.maxPrice != null) query.set("maxPrice", String(filter.maxPrice));
    if (filter?.inStockOnly) query.set("inStockOnly", "true");
    if (filter?.sortBy) query.set("sortBy", filter.sortBy);
    try {
      const data = await firstValueFrom(this.httpClientService.get<{totalProductCount: number, products: ListProduct[]}>({
        controller: "products", queryString: query.toString() }));
      successCallBack?.();
      return data;
    } catch (errorResponse) {
      errorCallBack?.((errorResponse as HttpErrorResponse).message);
      throw errorResponse;
    }
  }
  async getProduct(id: string): Promise<ProductDetail> {
    return await firstValueFrom(this.httpClientService.get<ProductDetail>({ controller: "products" }, id));
  }
  async getSuggestions(term: string, take: number = 6): Promise<ProductSuggestion[]> {
    return await firstValueFrom(this.httpClientService.get<ProductSuggestion[]>({
      controller: "products", action: "suggestions", queryString: `term=${encodeURIComponent(term)}&take=${take}` }));
  }
  async updateProduct(product: { id: string, name: string, stock: number, price: number }): Promise<void> {
    await firstValueFrom(this.httpClientService.put<any>({ controller: "products" }, product));
  }
  async deleteProduct(id: string) {
    const deleteObservable: Observable<any> = this.httpClientService.delete<any>({
      controller: "products"
    }, id);
    await firstValueFrom(deleteObservable);
  }
  async readImages(id: string, successCallBack?: () => void): Promise<ListProductImage[]> {
    const getObservable: Observable<ListProductImage[]> = this.httpClientService.get<ListProductImage[]>({
      controller: "products",
      action: "getproductimages"
    }, id);
    const images: ListProductImage[] = await firstValueFrom(getObservable);
    successCallBack?.();
    return images;
  }
  async deleteImage(id: string, imageId: string, successCallBack?: () => void){
    const deleteObservable = this.httpClientService.delete({
      controller: "products",
      action: "deleteproductimage",
      queryString: `imageId=${imageId}`
    }, id)
    await firstValueFrom(deleteObservable);
    successCallBack?.();
  }
  async changeShowcaseImage(imageId: string, productId: string, successCallBack?: () => void): Promise<void> {
    const changeShowcaseImageObservable = this.httpClientService.get({
      controller: "products",
      action: "changeshowcaseimage",
      queryString: `imageId=${imageId}&productId=${productId}`
    });
    await firstValueFrom(changeShowcaseImageObservable);
    successCallBack?.();
  }
  async updateProductInfo(productId: string, name: string, stock: number, price: number, successCallBack?: () => void) {
    const observable = this.httpClientService.put({
      controller: "products", action: "qrcode"
    }, { productId, name, stock, price});
    await firstValueFrom(observable);
    successCallBack?.();
  }
}
