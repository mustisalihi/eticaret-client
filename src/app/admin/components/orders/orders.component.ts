import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { ListComponent } from './list/list.component';

@Component({
    selector: 'app-orders',
    templateUrl: './orders.component.html',
    styleUrls: ['./orders.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent]
})
export class OrdersComponent extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService ) {
    super(spinner)
   }
  ngOnInit(): void {
    this.showSpinner(SpinnerType.ballFall);    
  }
}