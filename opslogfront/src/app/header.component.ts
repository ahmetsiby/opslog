import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="topbar" role="banner">
      <nav class="nav" aria-label="Navigation principale">
        <!-- Logo -->
        <a class="brand" routerLink="/home" aria-label="OPSLOG">
          <img src="logo.png" alt="OPSLOG" />
        </a>

        <!-- Navigation principale -->
        <ul class="nav-left">
          <li>
            <a
              class="nav-link"
              routerLink="/home"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: true }"
            >
              <svg viewBox="0 0 24 24" class="icon">
                <path d="M12 3l9 8h-3v10h-5v-6H11v6H6V11H3l9-8z"></path>
              </svg>
              <span>Accueil</span>
            </a>
          </li>

          <li>
            <a class="nav-link" routerLink="/clients" routerLinkActive="active">
              <svg viewBox="0 0 24 24" class="icon">
                <path
                  d="M16 11c1.66 0 3-1.57 3-3.5S17.66 4 16 4s-3 1.57-3 3.5S14.34 11 16 11zM8 11c1.66 0 3-1.57 3-3.5S9.66 4 8 4 5 5.57 5 7.5 6.34 11 8 11zm0 2c-2.67 0-8 1.34-8 4v3h10v-3c0-1.12.42-2.1 1.17-2.94C10.1 13.41 9.02 13 8 13zm8 0c-1.02 0-2.1.41-3.17 1.06C13.58 14.9 14 15.88 14 17v3h10v-3c0-2.66-5.33-4-8-4z"
                ></path>
              </svg>
              <span>Clients</span>
            </a>
          </li>

          <li>
            <a class="nav-link" routerLink="/tournee" routerLinkActive="active">
              <svg viewBox="0 0 24 24" class="icon">
                <path
                  d="M6 4a2 2 0 100 4 2 2 0 000-4zm0 14a2 2 0 100 4 2 2 0 000-4zM18 4a2 2 0 100 4 2 2 0 000-4zM7 6h8a2 2 0 012 2v2h-2V8H7V6zm10 12a2 2 0 01-2 2H7v-2h8v-2h2v2z"
                ></path>
              </svg>
              <span>Tournée</span>
            </a>
          </li>
        </ul>

        <!-- User / Dropdown -->
        <div class="nav-right">
          <div class="user">
            <button
              class="user-btn"
              type="button"
              (click)="toggleMenu($event)"
              [attr.aria-expanded]="menuOpen"
            >
              <svg viewBox="0 0 24 24" class="icon">
                <path
                  d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4.42 0-8 2.24-8 5v3h16v-3c0-2.76-3.58-5-8-5z"
                ></path>
              </svg>
              <svg viewBox="0 0 24 24" class="chev">
                <path d="M7 10l5 5 5-5H7z"></path>
              </svg>
            </button>

            <div class="dropdown" [class.open]="menuOpen">
              <!-- Réglages -->
              <a class="drop-item" routerLink="/settings" (click)="closeMenu()">
                <svg viewBox="0 0 24 24" class="icon">
                  <path
                    d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 00.12-.64l-1.92-3.32a.5.5 0 00-.6-.22l-2.39.96a7.1 7.1 0 00-1.63-.94l-.36-2.54A.5.5 0 0013.9 1h-3.8a.5.5 0 00-.49.42l-.36 2.54c-.58.23-1.12.54-1.63.94l-2.39-.96a.5.5 0 00-.6.22L2.71 7.48a.5.5 0 00.12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.83 14.52a.5.5 0 00-.12.64l1.92 3.32a.5.5 0 00.6.22l2.39-.96c.5.4 1.05.71 1.63.94l.36 2.54c.04.24.25.42.49.42h3.8c.24 0 .45-.18.49-.42l.36-2.54c.58-.23 1.12-.54 1.63-.94l2.39.96a.5.5 0 00.6-.22l1.92-3.32a.5.5 0 00-.12-.64l-2.03-1.58zM12 15.5A3.5 3.5 0 1112 8a3.5 3.5 0 010 7.5z"
                  ></path>
                </svg>
                <span>Réglages</span>
              </a>

              <!-- Déconnexion -->
              <button class="drop-item danger" type="button" (click)="logout()">
                <svg viewBox="0 0 24 24" class="icon">
                  <path
                    d="M10 17l1.41-1.41L8.83 13H21v-2H8.83l2.58-2.59L10 7l-7 7 7 7zM3 3h10v2H3v14h10v2H3a2 2 0 01-2-2V5a2 2 0 012-2z"
                  ></path>
                </svg>
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .topbar {
        position: sticky;
        top: 0;
        z-index: 50;
        background: #ffffff;
        border-bottom: 1px solid #e9e9e9;
      }

      .nav {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        max-width: 1100px;
        margin: 0 auto;
      }

      .brand {
        display: flex;
        align-items: center;
      }

      .brand img {
        width: 34px;
        height: 34px;
        border-radius: 999px;
        object-fit: cover;
        border: 1px solid #e5e7eb;
      }

      .nav-left {
        list-style: none;
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 auto;
        padding: 0;
      }

      .nav-link {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px;
        border-radius: 12px;
        text-decoration: none;
        color: #111;
        font-weight: 600;
        font-size: 14px;
        transition: background 0.15s ease, color 0.15s ease;
      }

      .nav-link:hover {
        background: #f3f4f6;
      }

      /* Desktop : bouton actif */
      .nav-link.active {
        background: #e8f5e9;
        color: #1b5e20;
      }

      .nav-link.active .icon {
        fill: #1b5e20;
      }

      .nav-right {
        margin-left: auto;
      }

      .icon {
        width: 18px;
        height: 18px;
        fill: currentColor;
      }

      .chev {
        width: 18px;
        height: 18px;
        fill: currentColor;
        opacity: 0.7;
      }

      .user {
        position: relative;
      }

      .user-btn {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px;
        border-radius: 12px;
        border: 1px solid #e5e7eb;
        background: #fff;
        cursor: pointer;
      }

      .dropdown {
        position: absolute;
        right: 0;
        top: calc(100% + 8px);
        min-width: 150px;
        background: #fff;
        border: 1px solid #e5e7eb;
        border-radius: 14px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
        padding: 6px;
        display: none;
      }

      .dropdown.open {
        display: block;
      }

      .drop-item {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        border-radius: 12px;
        background: transparent;
        border: none;
        text-decoration: none;
        color: #111;
        font-weight: 600;
        cursor: pointer;
        text-align: left;
      }

      .drop-item:hover {
        background: #f3f4f6;
      }

      .drop-item.danger {
        color: #b42318;
      }

      /* Mobile : icône active uniquement */
      @media (max-width: 520px) {
        .nav-link span {
          display: none;
        }

        .nav-link.active {
          background: transparent;
        }

        /* Pastille sur le lien (pas sur le svg) */
        .nav-link.active {
          border-radius: 999px;
          padding: 10px; /* garde ta zone tactile */
        }

        .nav-link.active::before {
          content: '';
          position: absolute;
          inset: 6px; /* taille de la pastille */
          border-radius: 999px;
          background: #d1e7dd;
          z-index: 0;
        }

        /* Le lien doit être relatif pour le ::before */
        .nav-link {
          position: relative;
        }

        /* L’icône reste à sa taille normale */
        .nav-link .icon {
          position: relative;
          z-index: 1;
          transition: transform 0.15s ease, fill 0.15s ease;
        }

        .nav-link.active .icon {
          fill: #0f5132;
          transform: scale(1.15);
        }

        .dropdown {
          min-width: 70px;
        }

        .drop-item span {
          display: none;
        }

        .drop-item {
          justify-content: center;
        }
      }
    `,
  ],
})
export class HeaderComponent {
  menuOpen = false;

  toggleMenu(event: MouseEvent) {
    event.stopPropagation();
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('document:click')
  closeOnOutsideClick() {
    this.menuOpen = false;
  }

  logout() {
    this.menuOpen = false;
    window.location.href = '/logout';
  }
}
