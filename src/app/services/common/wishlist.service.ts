import { Injectable, computed, signal } from '@angular/core';

export interface WishItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  readonly items = signal<WishItem[]>(this.load());
  readonly count = computed(() => this.items().length);

  has(id: string): boolean {
    return this.items().some(i => i.id === id);
  }
  toggle(item: WishItem): void {
    this.items.update(list => this.has(item.id) ? list.filter(i => i.id !== item.id) : [item, ...list]);
    this.save();
  }
  remove(id: string): void {
    this.items.update(list => list.filter(i => i.id !== id));
    this.save();
  }
  private load(): WishItem[] {
    try {
      return JSON.parse(localStorage.getItem("wishlist") ?? "[]");
    } catch {
      return [];
    }
  }
  private save(): void {
    try {
      localStorage.setItem("wishlist", JSON.stringify(this.items()));
    } catch { }
  }
}
