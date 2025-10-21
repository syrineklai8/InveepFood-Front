import { Component } from '@angular/core';
import { CoreService } from 'src/app/services/core.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-branding',
  imports: [ TranslateModule],
  template: `
    <a href="/" class="logodark">
      <img
  src="./assets/logo_inveep_food-.png"
  class="align-middle m-2"
  alt="logo"
  style="max-width: 160px; width: 60%; height: auto;"
/>

    </a>
  `,
})
export class BrandingComponent {
  options = this.settings.getOptions();
  constructor(private settings: CoreService) {}
}
