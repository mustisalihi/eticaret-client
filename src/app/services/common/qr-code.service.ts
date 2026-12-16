import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { Observable, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QrCodeService {
  constructor(private httpClientService: HttpClientService) { }
  async generateQRCode(productId: string) {
    const observable: Observable<Blob> = this.httpClientService.get({
      controller: "products", action: "qrcode",
      //when the response is a file, responseType must be set on the request
      responseType: 'blob' //the QR code comes back as a file, so it is read as a blob
    }, productId)
    return await firstValueFrom(observable);
  }
}