import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'user-registration-app';

  constructor(
    public router: Router,
    private auth: AuthService,
    private messageService: MessageService
  ) {}

  get showGoBackButton(): boolean {
    return this.isSignupRoute;
  }

  get isSignupRoute(): boolean {
    return this.router.url.startsWith('/signup');
  }

  get showLogoutButton(): boolean {
    return this.isDashboardRoute;
  }

  get isDashboardRoute(): boolean {
    return this.router.url.startsWith('/dashboard');
  }

  goToLogin(): void {
    this.router.navigate(['/']);
  }

  logout(): void {
    this.auth.logout();

    this.messageService.add({
      severity: 'info',
      summary: 'Logout',
      detail: 'Logged out'
    });

    this.router.navigate(['/']);
  }
}
