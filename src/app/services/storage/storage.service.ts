import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly THEME_KEY = 'app_theme';
  private readonly USERS_KEY = 'app_users';

  // Guardar tema
  setTheme(theme: string): void {
    localStorage.setItem(this.THEME_KEY, theme);
  }

  // Obtener tema
  getTheme(): string | null {
    return localStorage.getItem(this.THEME_KEY);
  }

  // Guardar usuarios
  setUsers(users: any[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  // Obtener usuarios
  getUsers(): any[] {
    const users = localStorage.getItem(this.USERS_KEY);
    return users ? JSON.parse(users) : [];
  }

  // Limpiar storage
  clearStorage(): void {
    localStorage.removeItem(this.THEME_KEY);
    localStorage.removeItem(this.USERS_KEY);
  }

  // Verificar si hay datos guardados
  hasSavedData(): boolean {
    return !!localStorage.getItem(this.USERS_KEY);
  }
}
