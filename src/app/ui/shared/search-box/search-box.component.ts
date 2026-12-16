import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, Subscription, catchError, debounceTime, distinctUntilChanged, from, of, switchMap, tap } from 'rxjs';
import { ProductSuggestion } from 'src/app/contracts/product/productsuggestion';
import { ProductService } from 'src/app/services/common/models/product.service';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatAutocomplete, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { MatOption } from '@angular/material/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { CurrencyPipe } from '@angular/common';
import { TPipe } from 'src/app/pipes/t.pipe';

@Component({
    selector: 'app-search-box',
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './search-box.component.html',
    styleUrls: ['./search-box.component.scss'],
    imports: [MatIcon, MatFormField, MatPrefix, MatSuffix, MatInput, MatAutocomplete, MatAutocompleteTrigger, MatOption, MatProgressSpinner, CurrencyPipe, TPipe]
})
export class SearchBoxComponent implements OnInit, OnDestroy {
  term = '';
  suggestions: ProductSuggestion[] = [];
  loading = false;
  searched = false;
  private input$ = new Subject<string>();
  private subscription?: Subscription;
  @ViewChild(MatAutocompleteTrigger) private trigger?: MatAutocompleteTrigger;

  constructor(private productService: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.subscription = this.input$.pipe(
      debounceTime(250),
      distinctUntilChanged(),
      tap(() => this.loading = true),
      switchMap(term => term.trim().length < 2
        ? of<ProductSuggestion[]>([])
        : from(this.productService.getSuggestions(term.trim())).pipe(catchError(() => of<ProductSuggestion[]>([]))))
    ).subscribe(result => {
      this.suggestions = result;
      this.loading = false;
      this.searched = this.term.trim().length >= 2;
    });
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  onInput(value: string): void {
    this.term = value;
    if (value.trim().length < 2) {
      this.suggestions = [];
      this.searched = false;
    }
    this.input$.next(value);
  }
  onEnter(event: Event): void {
    //when a suggestion is highlighted the autocomplete selects it; otherwise run a plain search
    if (this.trigger?.activeOption)
      return;
    event.preventDefault();
    this.submit();
  }
  submit(): void {
    const term = this.term.trim();
    if (!term)
      return;
    this.trigger?.closePanel();
    this.router.navigate(['/products', 1], { queryParams: { search: term } });
  }
  pick(suggestion: ProductSuggestion, input: HTMLInputElement): void {
    input.value = '';
    this.term = '';
    this.suggestions = [];
    this.searched = false;
    this.router.navigate(['/product', suggestion.id]);
  }
}
