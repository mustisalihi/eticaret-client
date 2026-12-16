import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-product-skeleton',
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
    <div class="grid">
      @for (n of items; track n) {
        <div class="sk-card">
          <div class="skeleton sk-img"></div>
          <div class="skeleton sk-line"></div>
          <div class="skeleton sk-line short"></div>
        </div>
      }
    </div>`,
    styles: [`
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 20px; }
    .sk-card { padding: 12px; border: 1px solid var(--mat-sys-outline-variant); border-radius: 16px; background: var(--mat-sys-surface-container-low); }
    .sk-img { height: 180px; border-radius: 12px; margin-bottom: 14px; }
    .sk-line { height: 14px; margin-bottom: 10px; }
    .short { width: 55%; }
  `]
})
export class ProductSkeletonComponent {
  @Input() set count(value: number) { this.items = Array.from({ length: value }, (_, i) => i); }
  items: number[] = Array.from({ length: 8 }, (_, i) => i);
}
