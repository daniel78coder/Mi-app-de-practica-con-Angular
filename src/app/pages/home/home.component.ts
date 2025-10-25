import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DataService } from '../../services/data/data.service';
import { NotificationService, NotificationType } from '../../services/notification/notification.service';
import { AnalyticsService } from '../../services/analytics/analytics.service'; // ← Nuevo
import { User } from '../../models/user';
import { UserListComponent } from '../../components/feature/user-list/user-list.component';
import { FormExampleComponent } from '../../components/feature/form-example/form-example.component';
import { NavTabsComponent } from '../../components/layout/nav-tabs/nav-tabs.component';
import { LoadingSpinnerComponent } from '../../components/shared/loading-spinner/loading-spinner.component';
import { CustomCardComponent } from '../../components/ui/custom-card/custom-card.component';
import { ModalDialogComponent } from '../../components/shared/modal-dialog/modal-dialog.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    UserListComponent,
    FormExampleComponent,
    NavTabsComponent,
    LoadingSpinnerComponent,
    CustomCardComponent,
    ModalDialogComponent,
    MatIconModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  welcomeMessage = '¡Bienvenido a mi aplicación de aprendizaje!';
  users: User[] = [];
  userCount: number = 0;
  isLoading: boolean = true;
  showClearModal: boolean = false;

  constructor(
    private dataService: DataService,
    private notificationService: NotificationService,
    private analyticsService: AnalyticsService // ← Nuevo
  ) {}

  ngOnInit() {
    this.analyticsService.trackPageView('home'); // ← Track page view

    this.isLoading = true;

    setTimeout(() => {
      this.loadUsers();
      this.isLoading = false;

      this.analyticsService.trackEvent('app_loaded', 'system', 'home_page'); // ← Track app load

      this.notificationService.show(
        `Sistema cargado con ${this.userCount} usuarios`,
        NotificationType.Success
      );
    }, 1500);
  }

  loadUsers() {
    const response = this.dataService.getUsers();
    this.users = response.data;
    this.userCount = this.dataService.getUserCount();
  }

  onLearnMoreClick() {
    this.analyticsService.trackUserAction('click', 'learn_more_button'); // ← Track button click

    this.notificationService.show(
      `Tenemos ${this.userCount} usuarios en el sistema`,
      NotificationType.Info
    );
  }

  onUserAdded(newUser: User) {
    this.dataService.addUser(newUser);
    this.loadUsers();

    this.analyticsService.trackEvent('user_added', 'users', 'new_user'); // ← Track user added

    this.notificationService.show(
      `Usuario ${newUser.name} agregado correctamente`,
      NotificationType.Success
    );
  }

  openClearModal() {
    this.analyticsService.trackUserAction('click', 'clear_users_button'); // ← Track modal open

    this.showClearModal = true;
  }

  onClearUsers() {
    const response = this.dataService.clearUsers();
    this.loadUsers();

    this.analyticsService.trackEvent('users_cleared', 'users', 'all_users'); // ← Track clear action

    this.notificationService.show(
      response.message,
      NotificationType.Success
    );
  }

  onModalCancel() {
    this.analyticsService.trackUserAction('cancel', 'clear_modal'); // ← Track cancel

    this.notificationService.info('Acción cancelada');
  }
}
