import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CardProduct } from 'src/app/contracts/product/cardproduct';
import { QuickViewDialogComponent } from 'src/app/ui/shared/quick-view-dialog/quick-view-dialog.component';

@Injectable({
  providedIn: 'root'
})
export class QuickViewService {
  constructor(private dialog: MatDialog) { }

  open(product: CardProduct): void {
    this.dialog.open(QuickViewDialogComponent, { data: product, width: "760px", maxWidth: "94vw" });
  }
}
