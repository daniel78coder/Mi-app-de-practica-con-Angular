import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService, ThemeMode } from '../../services/theme/theme.service';
import { NotificationService, NotificationType } from '../../services/notification/notification.service';
import { StorageService } from '../../services/storage/storage.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatDividerModule,
    MatIconModule
    // Remover CustomCardComponent y AlertMessageComponent si no se usan
  ],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  currentTheme: ThemeMode;
  enableNotifications = true;
  enableAnalytics = false;
  language = 'es';
  timezone = 'UTC-3';
  showSuccessAlert = false;

  themes = Object.values(ThemeMode);
  languages = [
    { value: 'es', label: 'Español' },
    { value: 'en', label: 'English' },
    { value: 'pt', label: 'Português' }
  ];
  timezones = [
    { value: 'UTC-3', label: 'UTC-3 (Argentina)' },
    { value: 'UTC-5', label: 'UTC-5 (EST)' },
    { value: 'UTC+0', label: 'UTC+0 (GMT)' },
    { value: 'UTC+1', label: 'UTC+1 (CET)' }
  ];

  constructor(
    private themeService: ThemeService,
    private notificationService: NotificationService,
    private storageService: StorageService
  ) {
    this.currentTheme = this.themeService.getCurrentTheme();
  }

  onThemeChange() {
    this.themeService.setTheme(this.currentTheme);
    this.showSuccessMessage('Tema actualizado correctamente');
  }

  onNotificationToggle() {
    const message = this.enableNotifications
      ? 'Notificaciones activadas'
      : 'Notificaciones desactivadas';
    this.showSuccessMessage(message);
  }

  onAnalyticsToggle() {
    const message = this.enableAnalytics
      ? 'Analytics activados'
      : 'Analytics desactivados';
    this.showSuccessMessage(message);
  }

  onLanguageChange() {
    this.showSuccessMessage('Idioma actualizado correctamente');
  }

  onTimezoneChange() {
    this.showSuccessMessage('Zona horaria actualizada');
  }

  clearData() {
    this.storageService.clearStorage();
    this.showSuccessMessage('Datos locales limpiados correctamente');
  }

  exportData() {
    // Simular exportación de datos
    const data = {
      theme: this.currentTheme,
      settings: {
        notifications: this.enableNotifications,
        analytics: this.enableAnalytics,
        language: this.language,
        timezone: this.timezone
      },
      timestamp: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `app-settings-${new Date().getTime()}.json`;
    link.click();

    URL.revokeObjectURL(url);
    this.showSuccessMessage('Configuración exportada correctamente');
  }

  private showSuccessMessage(message: string) {
    this.notificationService.show(message, NotificationType.Success);
    this.showSuccessAlert = true;

    setTimeout(() => {
      this.showSuccessAlert = false;
    }, 3000);
  }

  getThemeDisplayName(theme: ThemeMode): string {
    const themeNames: Record<ThemeMode, string> = {
      [ThemeMode.Light]: 'Claro',
      [ThemeMode.Dark]: 'Oscuro'
    };

    return themeNames[theme] || theme;
  }
}
