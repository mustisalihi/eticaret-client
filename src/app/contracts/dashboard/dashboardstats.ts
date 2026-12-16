export class DailyOrderCount {
  date: string;
  count: number;
}
export class DashboardStats {
  totalProducts: number;
  lowStockProducts: number;
  totalOrders: number;
  completedOrders: number;
  pendingOrders: number;
  totalUsers: number;
  revenue: number;
  ordersPerDay: DailyOrderCount[];
}
