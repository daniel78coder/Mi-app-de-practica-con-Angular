import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-nav-tabs',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTabsModule,
    MatIconModule
  ],
  templateUrl: './nav-tabs.component.html',
  styleUrls: ['./nav-tabs.component.scss']
})
export class NavTabsComponent {
  navLinks = [
    { path: '/home', label: 'Inicio', icon: 'home' },
    { path: '/about', label: 'Acerca de', icon: 'info' },
    { path: '/dashboard', label: 'Dashboard', icon: 'analytics' } // ← Nueva pestaña
  ];
}
