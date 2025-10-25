import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export enum ThemeMode {
  Light = 'light',
  Dark = 'dark'
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme = new BehaviorSubject<ThemeMode>(this.getInitialTheme());
  currentTheme$ = this.currentTheme.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: any) {} // ← Remover StorageService

  private getInitialTheme(): ThemeMode {
    // Solo en el navegador
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('app_theme');
      return savedTheme === ThemeMode.Dark ? ThemeMode.Dark : ThemeMode.Light;
    }
    return ThemeMode.Light; // Por defecto
  }

  toggleTheme() {
    const newTheme = this.currentTheme.value === ThemeMode.Light
      ? ThemeMode.Dark
      : ThemeMode.Light;

    this.setTheme(newTheme);
  }

  setTheme(theme: ThemeMode) {
    this.currentTheme.next(theme);
    this.applyTheme(theme);

    // Guardar directamente en localStorage
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('app_theme', theme);
    }
  }

  private applyTheme(theme: ThemeMode) {
    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.remove(ThemeMode.Light, ThemeMode.Dark);
      document.body.classList.add(theme);
    }
  }

  getCurrentTheme(): ThemeMode {
    return this.currentTheme.value;
  }
}
