import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
    selector: 'app-empty-state',
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
    <div class="empty">
      <mat-icon class="empty-icon" aria-hidden="true">{{ icon }}</mat-icon>
      <h5>{{ title }}</h5>
      @if (text) { <p>{{ text }}</p> }
      <ng-content></ng-content>
    </div>`,
    styles: [`
    .empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 40px 16px; color: var(--mat-sys-on-surface-variant); }
    .empty-icon { font-size: 56px; width: 56px; height: 56px; color: var(--mat-sys-outline); }
    h5 { margin: 8px 0 0; color: var(--mat-sys-on-surface); font-weight: 500; }
    p { margin: 0 0 8px; max-width: 360px; }
  `],
    imports: [MatIcon]
})
export class EmptyStateComponent {
  @Input() icon = 'inbox';
  @Input() title = '';
  @Input() text = '';
}
