import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <h3>BettaHub</h3>
          <p>
            The Beauty and Care of Betta Fish.
          </p>
          <div class="footer-social" aria-label="Social links">
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">YouTube</a>
            <a href="#" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a routerLink="/home">Home</a>
          <a routerLink="/overview">Care Guides</a>
          <a routerLink="/types">Types &amp; Colors</a>
          <a routerLink="/gallery">Gallery</a>
          <a routerLink="/faq">FAQ</a>
          <a routerLink="/store">Store Locator</a>
          <a routerLink="/about">About</a>
          <a routerLink="/contact">Contact</a>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Email: hello&#64;bettahub.com</p>
          <p>Phone: +1 (000) 123-4567</p>
          <p>Hours: Daily, 9am-6pm</p>
          <div class="footer-cta-links">
            @if (isLoggedIn) {
              <button class="footer-cta-button" type="button" (click)="logout()">Logout</button>
            } @else {
              <a routerLink="/login">Login</a>
              <a routerLink="/register">Register</a>
            }
          </div>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>BettaHub</span>
        <span>Professional Betta Care Resource</span>
        <span>© 2026 BettaHub. All rights reserved.</span>
      </div>
    </footer>
  `
})
export class FooterComponent {
  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  get isLoggedIn() {
    return this.auth.isAuthenticated();
  }

  logout() {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}
