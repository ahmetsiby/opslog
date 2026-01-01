import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main class="main">
      <section class="content">
        <router-outlet></router-outlet>
      </section>
    </main>
  `,
  styles: `
    :host {
      display: flex;
      flex: 1 1 auto;
      min-height: 0;
    }

    .main {
      display: flex;
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
    }

    .content {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      padding: 12px;
    }

    /* ==========================
       🖥 DESKTOP — OPTION A
       scroll page entière
       ========================== */
    @media (min-width: 769px) {
      .main {
        overflow: visible;
      }
    }

    /* ==========================
       📱 MOBILE — OPTION B
       scroll UNIQUEMENT le main
       ========================== */
    @media (max-width: 768px) {
      .main {
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }
    }
  `,
})
export class MainComponent {}
