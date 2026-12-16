import { Injectable, signal } from '@angular/core';
import { WishItem } from './wishlist.service';

@Injectable({
  providedIn: 'root'
})
export class RecentlyViewedService {
  private readonly max = 8;
  readonly items = signal<WishItem[]>(this.load());

  add(item: WishItem): void {
    this.items.update(list => [item, ...list.filter(i => i.id !== item.id)].slice(0, this.max));
    try {
      localStorage.setItem("recentlyViewed", JSON.stringify(this.items()));
    } catch { }
  }
  private load(): WishItem[] {
    try {
      return JSON.parse(localStorage.getItem("recentlyViewed") ?? "[]");
    } catch {
      return [];
    }
  }
}
