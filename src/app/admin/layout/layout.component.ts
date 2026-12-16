import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Subscription } from 'rxjs';
import { HeaderComponent } from './components/header/header.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDrawerContainer, MatDrawer, MatDrawerContent } from '@angular/material/sidenav';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';

@Component({
    selector: 'app-layout',
    templateUrl: './layout.component.html',
    styleUrls: ['./layout.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [HeaderComponent, MatIcon, MatDrawerContainer, MatDrawer, SidebarComponent, MatDrawerContent, RouterOutlet, FooterComponent, MatButtonModule]
})
export class LayoutComponent implements OnInit, OnDestroy {
  constructor(private breakpoints: BreakpointObserver) { }

  isMobile = false;
  private subscription?: Subscription;

  ngOnInit(): void {
    //below 992px the sidebar becomes an overlay that opens from a menu button
    this.subscription = this.breakpoints.observe('(max-width: 991.98px)').subscribe(state => this.isMobile = state.matches);
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
