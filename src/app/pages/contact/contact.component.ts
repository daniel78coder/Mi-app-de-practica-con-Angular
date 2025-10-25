import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { NotificationService, NotificationType } from '../../services/notification/notification.service';
import { CustomCardComponent } from '../../components/ui/custom-card/custom-card.component';
import { AlertMessageComponent } from '../../components/shared/alert-message/alert-message.component';

@Component({
  selector: 'app-contact',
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
    CustomCardComponent,
    AlertMessageComponent
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  showSuccessAlert = false;

  constructor(
    private fb: FormBuilder,
    private notificationService: NotificationService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      contactMethod: ['email', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Formulario de contacto:', this.contactForm.value);

      this.showSuccessAlert = true;
      this.notificationService.show(
        'Mensaje enviado correctamente. Te contactaremos pronto.',
        NotificationType.Success // ← Usar enum en lugar de string
      );

      this.contactForm.reset({
        contactMethod: 'email'
      });

      // Ocultar alerta después de 5 segundos
      setTimeout(() => {
        this.showSuccessAlert = false;
      }, 5000);
    }
  }
}
