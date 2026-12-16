import { Component, EventEmitter, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { CreateProduct } from 'src/app/contracts/product/createproduct';
import { NotifyType, NotifyOptions, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { FileUploadOptions } from 'src/app/services/common/fileupload/fileupload.component';
import { ProductService } from 'src/app/services/common/models/product.service';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-create',
    templateUrl: './create.component.html',
    styleUrls: ['./create.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatFormField, MatLabel, MatInput, MatButtonModule]
})
export class CreateComponent extends BaseComponent implements OnInit {

  constructor(spinner: NgxSpinnerService, private productService: ProductService, private notify: NotifyService)
  { super(spinner) }

  ngOnInit(): void { }

  @Output() addedProduct: EventEmitter<CreateProduct> = new EventEmitter();
  create(name: HTMLInputElement, stock: HTMLInputElement, price: HTMLInputElement){
    this.showSpinner(SpinnerType.ballFall);
    const createproduct: CreateProduct = new CreateProduct();
    createproduct.name = name.value;
    createproduct.stock = parseInt(stock.value);
    createproduct.price = parseFloat(price.value);

    this.productService.createProduct(createproduct, () => {
      this.hideSpinner(SpinnerType.ballFall);
      this.notify.message("Product added",
      { dismissOthers: true, messageType: NotifyType.Success, position:NotifyPosition.TopCenter});
      this.addedProduct.emit(createproduct); //emitted to the parent component, which refreshes the list
      },(errorMessage: string) => {
        this.notify.message(errorMessage,
          { dismissOthers:true, messageType:NotifyType.Error, position:NotifyPosition.TopCenter});}
    );
  }
}