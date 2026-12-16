import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { CardProduct } from 'src/app/contracts/product/cardproduct';
import { MatIcon } from '@angular/material/icon';
import { ProductCardComponent } from '../product-card/product-card.component';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-product-row',
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './product-row.component.html',
    styleUrls: ['./product-row.component.scss'],
    imports: [MatIcon, ProductCardComponent, MatButtonModule]
})
export class ProductRowComponent {
  @Input() heading = '';
  @Input() products: CardProduct[] = [];
  @Input() loading = false;
  @Output() quickView = new EventEmitter<CardProduct>();
  @ViewChild('track') track?: ElementRef<HTMLElement>;

  scroll(direction: number): void {
    const el = this.track?.nativeElement;
    el?.scrollBy({ left: direction * Math.max(280, el.clientWidth * 0.8), behavior: 'smooth' });
  }
}
