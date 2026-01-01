import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  template: `
    <footer class="footer">
      <div class="wrap">
        <!-- gauche -->
        <div class="left">
          <span class="brand">OPSLOG</span>
          <span class="dot">•</span>
          <span class="muted">Gestion livraisons & sécurité</span>
        </div>

        <!-- droite -->
        <div class="right">
          <span class="badge">●</span>
          <span class="muted">En ligne</span>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .footer {
        border-top: 1px solid #e5e7eb;
        background: #ffffff;
      }

      .wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 12px;
        width: 100%;
      }

      .left,
      .center,
      .right {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .brand {
        font-weight: 800;
        letter-spacing: 0.4px;
        color: #1b5e20;
        white-space: nowrap;
      }

      .dot {
        color: #9ca3af;
      }

      .muted {
        color: #6b7280;
        font-size: 13px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .center {
        justify-content: center;
        flex: 1 1 auto;
        flex-wrap: wrap;
        gap: 8px;
      }

      .link {
        text-decoration: none;
        color: #374151;
        font-size: 13px;
        padding: 6px 8px;
        border-radius: 8px;
      }

      .link:hover {
        background: #f3f4f6;
      }

      .right {
        justify-content: flex-end;
        white-space: nowrap;
      }

      .badge {
        font-size: 10px;
        line-height: 1;
        color: #1b5e20;
      }

      /* Mobile */
      @media (max-width: 520px) {
        .wrap {
          flex-direction: column;
          align-items: stretch;
          gap: 8px;
        }

        .left,
        .right {
          justify-content: center;
        }

        .center {
          justify-content: center;
        }
      }
    `,
  ],
})
export class FooterComponent {}
