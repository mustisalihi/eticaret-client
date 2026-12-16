import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { ListComponent } from './list/list.component';

@Component({
    selector: 'app-products',
    templateUrl: './products.component.html',
    styleUrls: ['./products.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent]
})
export class ProductsComponent extends BaseComponent implements OnInit {
  public avoidproducts(){}
  constructor(spinner: NgxSpinnerService) {//super calls the base class constructor
    super(spinner);
  }
  ngOnInit(): void {
  }

}