import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { Subscription, combineLatest } from 'rxjs';
import { BaseComponent } from 'src/app/base/base.component';
import { CardProduct, toCardProduct } from 'src/app/contracts/product/cardproduct';
import { FileService } from 'src/app/services/common/models/file.service';
import { ProductService } from 'src/app/services/common/models/product.service';
import { QuickViewService } from 'src/app/services/common/quick-view.service';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/core';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator } from '@angular/material/paginator';
import { ProductSkeletonComponent } from '../../../shared/product-skeleton/product-skeleton.component';
import { EmptyStateComponent } from '../../../shared/empty-state/empty-state.component';
import { ProductCardComponent } from '../../../shared/product-card/product-card.component';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-list',
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule, MatFormField, MatLabel, MatInput, MatSelect, MatOption, MatSlideToggle, MatButtonModule, MatPaginator, ProductSkeletonComponent, EmptyStateComponent, ProductCardComponent, TPipe]
})
export class ListComponent extends BaseComponent implements OnInit, OnDestroy {
  constructor(private productService: ProductService, private route: ActivatedRoute, private router: Router,
    private fileService: FileService, private quickView: QuickViewService, spinner: NgxSpinnerService) {
    super(spinner);
  }
  baseUrl = '';
  products: CardProduct[] = [];
  loading = true;
  currentPageNo = 1;
  totalProductCount = 0;
  totalPageCount = 0;
  pageSize = 8;
  pageList: number[] = [];
  filters = { search: '', minPrice: null as number | null, maxPrice: null as number | null, inStockOnly: false, sortBy: 'newest' };
  private subscription?: Subscription;

  async ngOnInit() {
    try {
      this.baseUrl = (await this.fileService.getBaseStorageUrl()).url;
    } catch { }
    this.subscription = combineLatest([this.route.paramMap, this.route.queryParamMap]).subscribe(([params, query]) => {
      this.currentPageNo = Math.max(1, parseInt(params.get('pageNo') ?? '1', 10) || 1);
      this.filters = {
        search: query.get('search') ?? '',
        minPrice: query.has('min') ? Number(query.get('min')) : null,
        maxPrice: query.has('max') ? Number(query.get('max')) : null,
        inStockOnly: query.get('stock') === '1',
        sortBy: query.get('sort') ?? 'newest'
      };
      this.load();
    });
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  async load() {
    this.loading = true;
    try {
      const data = await this.productService.listProducts(this.currentPageNo - 1, this.pageSize, undefined, undefined, this.filters);
      this.products = data.products.map(p => toCardProduct(p, this.baseUrl));
      this.totalProductCount = data.totalProductCount;
      this.totalPageCount = Math.max(1, Math.ceil(this.totalProductCount / this.pageSize));
      const from = Math.max(1, this.currentPageNo - 3);
      const to = Math.min(this.totalPageCount, this.currentPageNo + 3);
      this.pageList = [];
      for (let i = from; i <= to; i++)
        this.pageList.push(i);
    } catch {
      this.products = [];
      this.totalProductCount = 0;
    }
    this.loading = false;
  }
  apply() {
    const f = this.filters;
    this.router.navigate(['/products', 1], {
      queryParams: {
        search: f.search.trim() || null,
        min: f.minPrice ?? null,
        max: f.maxPrice ?? null,
        stock: f.inStockOnly ? 1 : null,
        sort: f.sortBy !== 'newest' ? f.sortBy : null
      }
    });
  }
  goTo(pageNo: number) {
    this.router.navigate(['/products', pageNo], { queryParamsHandling: 'preserve' });
  }
  reset() {
    this.router.navigate(['/products', 1]);
  }
  get hasFilters(): boolean {
    const f = this.filters;
    return !!f.search || f.minPrice != null || f.maxPrice != null || f.inStockOnly || f.sortBy !== 'newest';
  }
  openQuickView(product: CardProduct) {
    this.quickView.open(product);
  }
}
