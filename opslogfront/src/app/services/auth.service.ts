import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly KEY = 'isLoggedIn';

  isAuthenticated(): boolean {
    return localStorage.getItem(this.KEY) === 'true';
  }

  login(): void {
    // TEMPORAIRE (simulation de connexion)
    localStorage.setItem(this.KEY, 'true');
  }

  logout(): void {
    localStorage.removeItem(this.KEY);
  }
}
