import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../services/auth/auth.service';
import { NotificationService, NotificationType } from '../../services/notification/notification.service';
import { User, UserRole } from '../../models/user';
import { CustomCardComponent } from '../../components/ui/custom-card/custom-card.component';
import { AlertMessageComponent } from '../../components/shared/alert-message/alert-message.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatDividerModule,
    CustomCardComponent,
    AlertMessageComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  passwordForm: FormGroup;
  currentUser: User | null = null;
  isEditing = false;
  showSuccessAlert = false;

  userRoles = Object.values(UserRole);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      role: [UserRole.User, Validators.required]
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();

    if (this.currentUser) {
      this.profileForm.patchValue({
        name: this.currentUser.name,
        email: this.currentUser.email,
        phone: this.currentUser.phone || '',
        role: this.currentUser.role
      });
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;

    if (!this.isEditing && this.currentUser) {
      // Reset form to original values
      this.profileForm.patchValue({
        name: this.currentUser.name,
        email: this.currentUser.email,
        phone: this.currentUser.phone || '',
        role: this.currentUser.role
      });
    }
  }

  onProfileSubmit() {
    if (this.profileForm.valid) {
      console.log('Perfil actualizado:', this.profileForm.value);

      this.notificationService.show(
        'Perfil actualizado correctamente',
        NotificationType.Success
      );

      this.isEditing = false;
      this.showSuccessAlert = true;

      setTimeout(() => {
        this.showSuccessAlert = false;
      }, 5000);
    }
  }

  onPasswordSubmit() {
    if (this.passwordForm.valid) {
      const formValue = this.passwordForm.value;

      if (formValue.newPassword !== formValue.confirmPassword) {
        this.notificationService.show(
          'Las contraseñas no coinciden',
          NotificationType.Error
        );
        return;
      }

      console.log('Cambio de contraseña:', formValue);

      this.notificationService.show(
        'Contraseña actualizada correctamente',
        NotificationType.Success
      );

      this.passwordForm.reset();
    }
  }

  getRoleDisplayName(role: UserRole): string {
    const roleNames: Record<UserRole, string> = {
      [UserRole.Admin]: 'Administrador',
      [UserRole.User]: 'Usuario',
      [UserRole.Guest]: 'Invitado'
    };

    return roleNames[role] || role;
  }
}
