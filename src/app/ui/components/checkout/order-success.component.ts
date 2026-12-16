import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { TPipe } from 'src/app/pipes/t.pipe';

import { MatButtonModule } from '@angular/material/button';
@Component({
    selector: 'app-order-success',
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
      <div class="page done">
        <mat-icon class="big" aria-hidden="true">check_circle</mat-icon>
        <h1>{{ 'success.title' | t }}</h1>
        <p class="muted">{{ 'success.text' | t }}</p>
        <div class="code"><span class="muted">{{ 'success.code' | t }}</span><strong>{{ code }}</strong></div>
        <div class="buttons">
          <a mat-flat-button routerLink="/my-orders">{{ 'success.viewOrders' | t }}</a>
          <a mat-stroked-button routerLink="/products/1">{{ 'success.continue' | t }}</a>
        </div>
      </div>`,
    styles: [`
      .done { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; padding-top: 56px; }
      .big { font-size: 88px; width: 88px; height: 88px; color: var(--mat-sys-primary); }
      h1 { margin: 0; font-weight: 500; }
      .muted { color: var(--mat-sys-on-surface-variant); }
      .code { display: flex; flex-direction: column; gap: 2px; margin: 12px 0; padding: 14px 28px; border-radius: 16px; background: var(--mat-sys-primary-container); color: var(--mat-sys-on-primary-container); }
      .code strong { font-size: 1.5rem; letter-spacing: .06em; }
      .buttons { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    `],
    imports: [MatIcon, RouterLink, TPipe, MatButtonModule]
})
export class OrderSuccessComponent {
  code: string;
  constructor(route: ActivatedRoute) {
    this.code = route.snapshot.paramMap.get('code') ?? '';
  }
}
