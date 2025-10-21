import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { BrandingComponent } from './branding.component';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MaterialModule } from 'src/app/material.module';
import { navItems } from './sidebar-data';
import { NavItem } from './nav-item/nav-item';
import {AppNavItemComponent} from './nav-item/nav-item.component';
import { CommonModule } from '@angular/common'; // ✅ AJOUT ICI
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-sidebar',
  imports: [BrandingComponent, TablerIconsModule, MaterialModule,AppNavItemComponent,CommonModule , TranslateModule], // ✅ Ajout de CommonModule et TranslateModule
    standalone: true, // si ce n’est pas encore mis
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent implements OnInit {
  constructor() {}
  @Input() showToggle = true;
  @Output() toggleMobileNav = new EventEmitter<void>();
  @Output() toggleCollapsed = new EventEmitter<void>();

 role: string = '';
  filteredNavItems: NavItem[] = [];

  ngOnInit(): void {
    this.role = localStorage.getItem('role') || '';
this.filteredNavItems = this.filterNavItemsByRole(this.deepClone(navItems));
  }
deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

  filterNavItemsByRole(items: NavItem[]): NavItem[] {
    return items
      .filter(item => !item.allowedRoles || item.allowedRoles.includes(this.role))
      .map(item => ({
        ...item,
        children: item.children ? this.filterNavItemsByRole(item.children) : []
      }));
  }
}
