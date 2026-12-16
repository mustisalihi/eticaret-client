import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent } from 'src/app/base/base.component';
import { HubUrls } from 'src/app/constants/hub-urls';
import { ReceiveFunctions } from 'src/app/constants/receive-functions';
import { DashboardStats } from 'src/app/contracts/dashboard/dashboardstats';
import { NotifyType, NotifyPosition, NotifyService} from 'src/app/services/admin/notify.service';
import { DashboardService } from 'src/app/services/common/models/dashboard.service';
import { SignalrService } from 'src/app/services/common/signalr.service';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe, DatePipe } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatRipple } from '@angular/material/core';
interface Bar { x: number; y: number; h: number; count: number; label: string; }

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink, MatIcon, CurrencyPipe, DatePipe, MatButtonModule, MatCardModule, MatButtonToggleModule, MatRipple]
})
export class DashboardComponent extends BaseComponent implements OnInit {
  constructor(private notify: NotifyService, spinner: NgxSpinnerService, private signalrService: SignalrService,
    private dashboardService: DashboardService) {
    super(spinner) //super calls the base class constructor
  }
  readonly chartWidth = 700;
  readonly chartHeight = 230;
  private readonly left = 34;
  private readonly bottom = 28;
  private readonly top = 18;

  stats?: DashboardStats;
  loading = true;
  failed = false;
  days = 7;
  bars: Bar[] = [];
  barWidth = 24;
  gridLines: { y: number; value: number }[] = [];
  liveOrders: { message: string; time: Date }[] = [];

  async ngOnInit() {
    await this.loadStats();
    this.signalrService.on(HubUrls.ProductHub, ReceiveFunctions.ProductAddedMessageReceiveFunction, message => {
      this.notify.message(message, { messageType: NotifyType.Notify, position: NotifyPosition.TopRight });
    });
    this.signalrService.on(HubUrls.orderHub, ReceiveFunctions.OrderAddedMessageReceiveFunction, message => {
      this.notify.message(message, { messageType: NotifyType.Notify, position: NotifyPosition.TopCenter });
      this.liveOrders = [{ message: String(message), time: new Date() }, ...this.liveOrders].slice(0, 8);
      this.loadStats(false);
    });
  }
  async setDays(days: number) {
    this.days = days;
    await this.loadStats();
  }
  async loadStats(showSkeleton = true) {
    if (showSkeleton)
      this.loading = true;
    try {
      this.stats = await this.dashboardService.getStats(this.days);
      this.failed = false;
      this.buildChart();
    } catch {
      this.failed = true;
    }
    this.loading = false;
  }
  private buildChart() {
    const points = this.stats?.ordersPerDay ?? [];
    const max = Math.max(1, ...points.map(p => p.count));
    const plotW = this.chartWidth - this.left - 8;
    const plotH = this.chartHeight - this.top - this.bottom;
    const slot = points.length ? plotW / points.length : plotW;
    this.barWidth = Math.min(40, slot * 0.6);
    this.bars = points.map((p, i) => {
      const h = (p.count / max) * plotH;
      return {
        x: this.left + i * slot + (slot - this.barWidth) / 2,
        y: this.top + plotH - h,
        h,
        count: p.count,
        label: p.date.slice(5)
      };
    });
    this.gridLines = [0, 0.5, 1].map(f => ({ y: this.top + plotH - f * plotH, value: Math.round(f * max * 10) / 10 }));
  }
  labelEvery(): number {
    return this.bars.length > 14 ? 3 : 1;
  }
}
