import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Modernize Angular Admin Template';
   constructor(private translate: TranslateService) {
    translate.addLangs(['fr', 'en', 'ar']);
    translate.setDefaultLang('fr'); // par défaut
  }

  switchLang(lang: string) {
    this.translate.use(lang);
  }
}
