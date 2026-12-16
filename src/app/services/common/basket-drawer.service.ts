import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { BasketsComponent } from 'src/app/ui/components/baskets/baskets.component';

@Injectable({
  providedIn: 'root'
})
export class BasketDrawerService {
  constructor(private dialog: MatDialog) { }

  open(): void {
    if (this.dialog.getDialogById('basket-drawer'))
      return;
    this.dialog.open(BasketsComponent, {
      id: 'basket-drawer', panelClass: 'basket-drawer', position: { top: '0', right: '0' },
      width: 'min(440px, 100vw)', maxWidth: '100vw', height: '100vh', maxHeight: '100vh', autoFocus: false
    });
  }
}
