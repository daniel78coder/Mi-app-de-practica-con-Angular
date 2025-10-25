import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { User } from '../../../models/user';
import { FormatPhonePipe } from '../../../pipes/format-phone.pipe';
import { SearchBoxComponent } from '../../ui/search-box/search-box.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    FormatPhonePipe,
    SearchBoxComponent
  ],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnChanges {
  @Input() users: User[] = [];

  filteredUsers: User[] = [];
  searchTerm: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['users']) {
      this.filteredUsers = [...this.users];
    }
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm = searchTerm.toLowerCase();
    this.filterUsers();
  }

  private filterUsers(): void {
    if (!this.searchTerm.trim()) {
      this.filteredUsers = [...this.users];
      return;
    }

    this.filteredUsers = this.users.filter(user =>
      user.name?.toLowerCase().includes(this.searchTerm) ||
      user.email?.toLowerCase().includes(this.searchTerm) ||
      user.role?.toLowerCase().includes(this.searchTerm) ||
      user.phone?.includes(this.searchTerm)
    );
  }

  get filteredCount(): number {
    return this.filteredUsers.length;
  }

  get totalCount(): number {
    return this.users.length;
  }

  // Método para obtener color del chip según el rol
  getRoleColor(role: string | undefined): string {
    if (!role) return 'primary';

    const roleColors: { [key: string]: string } = {
      'admin': 'warn',
      'user': 'primary',
      'editor': 'accent',
      'manager': 'primary'
    };

    return roleColors[role.toLowerCase()] || 'primary';
  }

  // Métodos para acciones - con validación de undefined
  onEmailClick(email: string | undefined): void {
    if (email) {
      window.location.href = `mailto:${email}`;
    }
  }

  onPhoneClick(phone: string | undefined): void {
    if (phone) {
      const cleanPhone = phone.replace(/\D/g, '');
      window.location.href = `tel:${cleanPhone}`;
    }
  }

  // Métodos auxiliares para verificar disponibilidad
  hasEmail(email: string | undefined): boolean {
    return !!email && email.trim().length > 0;
  }

  hasPhone(phone: string | undefined): boolean {
    return !!phone && phone.trim().length > 0;
  }
}
