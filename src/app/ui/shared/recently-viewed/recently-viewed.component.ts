import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { RecentlyViewedService } from 'src/app/services/common/recently-viewed.service';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-recently-viewed',
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
    @if (visible.length) {
      <section class="rv">
        <h3>{{ 'recent.title' | t }}</h3>
        <div class="strip">
          @for (item of visible; track item.id) {
            <a class="mini" [routerLink]="['/product', item.id]">
              @if (item.imageUrl) { <img [src]="item.imageUrl" [alt]="item.name" loading="lazy"> }
              @else { <span class="ph"><mat-icon>image</mat-icon></span> }
              <span class="n">{{ item.name }}</span>
              <span class="p">{{ item.price | currency:'TRY':'symbol-narrow' }}</span>
            </a>
          }
        </div>
      </section>
    }`,
    styles: [`
    .rv { margin: 32px 0; }
    h3 { font-size: 1.2rem; font-weight: 500; margin: 0 0 12px; }
    .strip { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 8px; }
    .mini { flex: 0 0 140px; display: flex; flex-direction: column; gap: 4px; text-decoration: none; color: var(--mat-sys-on-surface); }
    img, .ph { width: 140px; height: 100px; object-fit: cover; border-radius: 12px; background: var(--mat-sys-surface-container); display: inline-flex; align-items: center; justify-content: center; }
    .n { font-size: .85rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .p { font-size: .85rem; font-weight: 600; color: var(--mat-sys-primary); }
  `],
    imports: [RouterLink, MatIcon, CurrencyPipe, TPipe]
})
export class RecentlyViewedComponent {
  @Input() excludeId = '';
  constructor(private recent: RecentlyViewedService) { }
  get visible() {
    return this.recent.items().filter(i => i.id !== this.excludeId);
  }
}
