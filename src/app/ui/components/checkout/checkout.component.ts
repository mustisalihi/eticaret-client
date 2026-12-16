import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CreateOrder } from 'src/app/contracts/order/createorder';
import { BasketStateService } from 'src/app/services/common/basket-state.service';
import { OrderService } from 'src/app/services/common/models/order.service';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-checkout',
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [EmptyStateComponent, RouterLink, FormsModule, ReactiveFormsModule, MatIcon, MatButtonModule, MatCardModule, MatFormField, MatLabel, MatError, MatInput, CurrencyPipe, TPipe]
})
export class CheckoutComponent implements OnInit {
  constructor(private fb: FormBuilder, private orderService: OrderService, private router: Router, public state: BasketStateService) { }

  form!: FormGroup;
  submitted = false;
  placing = false;
  loading = true;

  async ngOnInit() {
    this.form = this.fb.group({
      address: ['', [Validators.required, Validators.minLength(10)]],
      description: ['']
    });
    await this.state.refresh();
    this.loading = false;
  }
  get address() {
    return this.form.controls['address'];
  }
  async placeOrder() {
    this.submitted = true;
    if (this.form.invalid || this.state.items().length === 0 || this.placing)
      return;
    this.placing = true;
    try {
      const order = new CreateOrder();
      order.address = this.form.value.address;
      order.description = this.form.value.description ?? '';
      const result = await this.orderService.createOrder(order);
      await this.state.refresh();
      this.router.navigate(['/checkout/success', result.orderCode]);
    } finally {
      this.placing = false;
    }
  }
}
