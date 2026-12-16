import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from './services/common/auth.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from 'src/app/services/ui/custom-toastr.service';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { ThemeService } from './services/common/theme.service';
import { BasketStateService } from './services/common/basket-state.service';
import { BasketDrawerService } from './services/common/basket-drawer.service';
import { WishlistService } from './services/common/wishlist.service';
import { SessionService } from './services/common/session.service';
import { I18nService } from './services/common/i18n.service';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger, MatMenuModule } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';
import { MatBadge } from '@angular/material/badge';
import { MatTooltip } from '@angular/material/tooltip';
import { SearchBoxComponent } from './ui/shared/search-box/search-box.component';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { TPipe } from './pipes/t.pipe';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink, RouterLinkActive, RouterOutlet, MatIcon, MatToolbar, MatMenu, MatMenuItem, MatMenuTrigger, MatDivider, MatBadge, MatTooltip, SearchBoxComponent, NgxSpinnerComponent, TPipe, MatButtonModule, MatMenuModule]
})
export class AppComponent implements OnInit {
  title = 'Client';

  constructor(public authService: AuthService, private toastrService: CustomToastrService, private router: Router,
    public theme: ThemeService, public basketState: BasketStateService, private basketDrawer: BasketDrawerService,
    public wishlist: WishlistService, private session: SessionService, public i18n: I18nService) {
    this.session.startup();
    this.authService.identityCheck();
  }

  ngOnInit(): void {
    //keep the basket badge in step with the session
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      this.authService.identityCheck();
      this.basketState.refresh();
    });
  }
  logOut(){
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    this.authService.identityCheck();//check identity update _isAuthenticated to false
    this.basketState.clear();
    this.router.navigate([""]); //after loggin out, navigate to home page.
    this.toastrService.message(this.i18n.t('nav.loggedOut'), this.i18n.t('nav.logout'),
      { messageType: ToastrMessageType.Warning, position: ToastrPosition.TopCenter })
  }
  openBasket(){
    this.basketDrawer.open();
  }
}
