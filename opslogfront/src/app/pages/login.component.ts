import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="login-page">
      <div class="login-card">
        <!-- LOGO -->
        <img src="logo.png" alt="OPSLOG" class="logo" />

        <!-- FORM -->
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <label>
            Identifiant
            <input
              type="text"
              name="username"
              [(ngModel)]="username"
              required
              autocomplete="username"
            />
          </label>

          <label>
            Mot de passe
            <input
              type="password"
              name="password"
              [(ngModel)]="password"
              required
              autocomplete="current-password"
            />
          </label>

          <button type="submit" [disabled]="loginForm.invalid">
            Se connecter
          </button>
        </form>
      </div>
    </section>
  `,
  styles: `
    .login-page {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f9fafb;
    }

    .login-card {
      width: 100%;
      max-width: 360px;
      padding: 20px;
      border-radius: 16px;
      background: white;
      border: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .logo {
      width: 64px;
      margin: 0 auto;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    label {
      display: flex;
      flex-direction: column;
      font-weight: 600;
      gap: 6px;
    }

    input {
      padding: 10px;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      font-size: 14px;
    }

    button {
      margin-top: 8px;
      padding: 10px;
      border-radius: 12px;
      border: none;
      background: #1b5e20;
      color: white;
      font-weight: 600;
      cursor: pointer;
    }

    button:disabled {
      background: #9ca3af;
      cursor: not-allowed;
    }

    .error {
      text-align: center;
      color: #b42318;
      font-weight: 600;
    }
  `,
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    // 🔐 simulation de login
    if (this.username && this.password) {
      this.auth.login();
      this.router.navigateByUrl('/home');
    } else {
      this.error = 'Identifiant ou mot de passe incorrect';
    }
  }
}
