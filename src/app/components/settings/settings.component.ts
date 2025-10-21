import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-settings',
  imports: [  
    CommonModule,
    FormsModule,
    TranslateModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
constructor(public translate: TranslateService) {
  // langues supportées
  translate.addLangs(['fr', 'ar']);
  translate.setDefaultLang('fr'); // ✅ français par défaut

  const browserLang = translate.getBrowserLang();
  translate.use(browserLang?.match(/fr|ar/) ? browserLang : 'fr'); // fallback FR
}


  switchLang(lang: string) {
    this.translate.use(lang);
  }
}
