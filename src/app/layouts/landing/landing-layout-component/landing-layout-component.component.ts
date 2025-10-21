// landing-layout.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-layout',
  template: `
    <router-outlet></router-outlet>
  `,
  styles: [`
    :host {
      display: block;
      height: 100%;
    }
  `]
})
export class LandingLayoutComponent {}