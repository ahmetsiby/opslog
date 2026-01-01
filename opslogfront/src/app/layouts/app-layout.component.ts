import { Component } from '@angular/core';
import { HeaderComponent } from '../header.component';
import { MainComponent } from '../main.component';
import { FooterComponent } from '../footer.component';

@Component({
  standalone: true,
  imports: [HeaderComponent, MainComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <app-main></app-main>
    <app-footer></app-footer>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
      width: 100%;
      overflow-x: hidden;
    }

    app-main {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
    }

    app-header,
    app-footer {
      flex: 0 0 auto;
    }
  `,
})
export class AppLayoutComponent {}
