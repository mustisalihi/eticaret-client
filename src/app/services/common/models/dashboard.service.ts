import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClientService } from '../http-client.service';
import { DashboardStats } from 'src/app/contracts/dashboard/dashboardstats';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor(private httpClientService: HttpClientService) { }

  async getStats(days: number = 7): Promise<DashboardStats> {
    return await firstValueFrom(this.httpClientService.get<DashboardStats>({
      controller: "dashboard", queryString: `days=${days}` }));
  }
}
