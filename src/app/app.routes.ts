import { Routes } from '@angular/router';
import { AuthGuard } from './guards/common/auth.guard';
import { LayoutComponent } from './admin/layout/layout.component';
import { HomeComponent } from './ui/components/home/home.component';

export const routes: Routes = [
  {
    path: 'admin', component: LayoutComponent, canActivate: [AuthGuard], children: [
      { path: '', loadComponent: () => import('./admin/components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'products', loadComponent: () => import('./admin/components/products/products.component').then(m => m.ProductsComponent) },
      { path: 'orders', loadComponent: () => import('./admin/components/orders/orders.component').then(m => m.OrdersComponent) },
      { path: 'customers', loadComponent: () => import('./admin/components/customers/customers.component').then(m => m.CustomersComponent) },
      { path: 'authorize-menu', loadComponent: () => import('./admin/components/authorize-menu/authorize-menu.component').then(m => m.AuthorizeMenuComponent) },
      { path: 'roles', loadComponent: () => import('./admin/components/roles/roles.component').then(m => m.RolesComponent) },
      { path: 'users', loadComponent: () => import('./admin/components/users/users.component').then(m => m.UsersComponent) },
    ],
  },
  { path: '', component: HomeComponent },
  { path: 'product/:id', loadComponent: () => import('./ui/components/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
  { path: 'checkout', canActivate: [AuthGuard], loadComponent: () => import('./ui/components/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'checkout/success/:code', canActivate: [AuthGuard], loadComponent: () => import('./ui/components/checkout/order-success.component').then(m => m.OrderSuccessComponent) },
  { path: 'my-orders', canActivate: [AuthGuard], loadComponent: () => import('./ui/components/my-orders/my-orders.component').then(m => m.MyOrdersComponent) },
  { path: 'profile', canActivate: [AuthGuard], loadComponent: () => import('./ui/components/profile/profile.component').then(m => m.ProfileComponent) },
  { path: 'wishlist', loadComponent: () => import('./ui/components/wishlist/wishlist.component').then(m => m.WishlistComponent) },
  { path: 'baskets', loadComponent: () => import('./ui/components/baskets/baskets.component').then(m => m.BasketsComponent) },
  { path: 'products', loadComponent: () => import('./ui/components/products/products.component').then(m => m.ProductsComponent) },
  { path: 'products/:pageNo', loadComponent: () => import('./ui/components/products/products.component').then(m => m.ProductsComponent) },
  { path: 'register', loadComponent: () => import('./ui/components/register/register.component').then(m => m.RegisterComponent) },
  { path: 'login', loadComponent: () => import('./ui/components/login/login.component').then(m => m.LoginComponent) },
  { path: 'reset-password', loadComponent: () => import('./ui/components/reset-password/reset-password.component').then(m => m.ResetPasswordComponent) },
  { path: 'update-password/:userId/:resetToken', loadComponent: () => import('./ui/components/update-password/update-password.component').then(m => m.UpdatePasswordComponent) },
];
