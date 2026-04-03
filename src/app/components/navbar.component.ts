import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="container nav-wrap">
        <a routerLink="/" class="brand">BettaHub</a>
        <button
          class="menu-toggle"
          (click)="menuOpen.set(!menuOpen())"
          type="button"
          aria-label="Open navigation menu"
          [attr.aria-expanded]="menuOpen()"
        >
          Menu
        </button>
        <nav class="nav-links" [class.open]="menuOpen()">
          @if (isLoggedIn) {
            <a routerLink="/home" routerLinkActive="active">Home</a>
            <a routerLink="/overview" routerLinkActive="active">Care Guides</a>
            <a routerLink="/types" routerLinkActive="active">Types &amp; Colors</a>
            <a routerLink="/gallery" routerLinkActive="active">Gallery</a>
            <a routerLink="/faq" routerLinkActive="active">FAQ</a>
            <a routerLink="/about" routerLinkActive="active">About</a>
            <a routerLink="/contact" routerLinkActive="active">Contact</a>
           
          } @else {
      
            <a routerLink="/login" routerLinkActive="active" class="nav-cta">Login</a>
            <a routerLink="/register" routerLinkActive="active" class="nav-cta nav-cta-accent">Register</a>
          }
        </nav>
      </div>
    </header>
  `
})
export class NavbarComponent {
  menuOpen = signal(false);

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  get isLoggedIn() {
    return this.auth.isAuthenticated();
  }

  logout() {
    this.auth.logout();
    this.menuOpen.set(false);
    void this.router.navigateByUrl('/');
  }
}
