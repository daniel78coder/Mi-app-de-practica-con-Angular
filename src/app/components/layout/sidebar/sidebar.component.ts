import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule, MatIconModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Output() menuItemClick = new EventEmitter<string>();

  menuItems = [
    { path: '/home', label: 'Inicio', icon: 'home' },
    { path: '/dashboard', label: 'Dashboard', icon: 'analytics' },
    { path: '/about', label: 'Acerca de', icon: 'info' },
    { type: 'divider' },
    { label: 'Configuración', icon: 'settings', action: 'settings' },
    { label: 'Ayuda', icon: 'help', action: 'help' }
  ];

  onMenuItemClick(action?: string) {
    if (action) {
      this.menuItemClick.emit(action);
    }
  }
}
