import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export enum NotificationType {
  Success = 'success',
  Error = 'error',
  Warning = 'warning',
  Info = 'info'
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {}

  // Método genérico
  show(message: string, type: NotificationType = NotificationType.Info) {
    const panelClass = this.getPanelClass(type);

    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      panelClass: [panelClass],
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }

  // Métodos específicos
  success(message: string) {
    this.show(message, NotificationType.Success);
  }

  error(message: string) {
    this.show(message, NotificationType.Error);
  }

  warning(message: string) {
    this.show(message, NotificationType.Warning);
  }

  info(message: string) {
    this.show(message, NotificationType.Info);
  }

  private getPanelClass(type: NotificationType): string {
    switch (type) {
      case NotificationType.Success:
        return 'notification-success';
      case NotificationType.Error:
        return 'notification-error';
      case NotificationType.Warning:
        return 'notification-warning';
      default:
        return 'notification-info';
    }
  }
}
