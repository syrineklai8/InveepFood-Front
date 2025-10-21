import {
  Component,
  Output,
  EventEmitter,
  Input,
  ViewEncapsulation,
} from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MaterialModule } from 'src/app/material.module';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgScrollbarModule } from 'ngx-scrollbar';

@Component({
  selector: 'app-header',
    standalone: true,

  imports: [
    RouterModule,
    CommonModule,
    NgScrollbarModule,
    TablerIconsModule,
    MaterialModule,
  ],
  templateUrl: './header.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent {
  @Input() showToggle = true;
  @Input() toggleChecked = false;
  @Output() toggleMobileNav = new EventEmitter<void>();
    constructor(private router: Router) {}

  logout() {
    // Supprimez tous les éléments du localStorage
    localStorage.clear();
    
    // Redirigez vers la page de login
    this.router.navigate(['/login']);
  }
  goToProfile() {
  this.router.navigate(['/profile']);
}
 goToSettings() {
  this.router.navigate(['/settings']);
}
}