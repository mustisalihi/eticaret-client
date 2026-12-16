import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Component, Inject, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ListProduct } from 'src/app/contracts/product/listproduct';
import { ListProductImage } from 'src/app/contracts/product/listproductimage';
import { FileService } from 'src/app/services/common/models/file.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { ConfirmDialogComponent } from 'src/app/ui/shared/confirm-dialog/confirm-dialog.component';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-edit-product-dialog',
    templateUrl: './edit-product-dialog.component.html',
    styleUrls: ['./edit-product-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatFormField, MatLabel, MatError, MatInput, MatDialogTitle, CdkScrollable, MatDialogContent, FormsModule, ReactiveFormsModule, MatTooltip, MatIcon, MatDialogActions, MatDialogClose, MatButtonModule]
})
export class EditProductDialogComponent implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) public data: ListProduct, private ref: MatDialogRef<EditProductDialogComponent, boolean>,
    private fb: FormBuilder, private productService: ProductService, private fileService: FileService,
    private dialog: MatDialog, private snackBar: MatSnackBar) { }

  form!: FormGroup;
  images = signal<ListProductImage[]>([]);
  baseUrl = signal('');
  saving = false;
  submitted = false;

  async ngOnInit() {
    this.form = this.fb.group({
      name: [this.data.name, [Validators.required, Validators.minLength(3)]],
      stock: [this.data.stock, [Validators.required, Validators.min(0)]],
      price: [this.data.price, [Validators.required, Validators.min(0)]]
    });
    try {
      this.baseUrl.set((await this.fileService.getBaseStorageUrl()).url);
      await this.loadImages();
    } catch { }
  }
  async loadImages() {
    this.images.set(await this.productService.readImages(this.data.id));
  }
  async makeShowcase(image: ListProductImage) {
    if (image.showcase)
      return;
    await this.productService.changeShowcaseImage(image.id, this.data.id);
    await this.loadImages();
    this.snackBar.open('Showcase image changed', 'OK', { duration: 2500 });
  }
  removeImage(image: ListProductImage) {
    this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete image', message: `Delete ${image.fileName}? This cannot be undone.`, confirmText: 'Delete', danger: true }
    }).afterClosed().subscribe(async confirmed => {
      if (!confirmed)
        return;
      await this.productService.deleteImage(this.data.id, image.id);
      await this.loadImages();
      this.snackBar.open('Image deleted', 'OK', { duration: 2500 });
    });
  }
  async save() {
    this.submitted = true;
    if (this.form.invalid)
      return;
    this.saving = true;
    try {
      const v = this.form.value;
      await this.productService.updateProduct({ id: this.data.id, name: v.name, stock: Number(v.stock), price: Number(v.price) });
      this.ref.close(true);
    } finally {
      this.saving = false;
    }
  }
}
