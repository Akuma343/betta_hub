import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  register(name: string, email: string, password: string) {
    this.errorMessage = '';
    this.successMessage = '';

    const result = this.auth.registerAccount({ name, email, password });
    if (!result.ok) {
      this.errorMessage = result.message;
      return;
    }

    this.successMessage = result.message;
    setTimeout(() => {
      void this.router.navigateByUrl('/login');
    }, 700);
  }
}
