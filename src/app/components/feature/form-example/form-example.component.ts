import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { User, UserRole } from '../../../models/user';

@Component({
  selector: 'app-form-example',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './form-example.component.html',
  styleUrls: ['./form-example.component.scss']
})
export class FormExampleComponent {
  @Output() userAdded = new EventEmitter<User>();

  userForm: FormGroup;
  userRoles = Object.values(UserRole);

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      role: [UserRole.User, Validators.required]
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      const newUser: User = {
        id: Date.now(), // ID temporal
        ...this.userForm.value
      };

      this.userAdded.emit(newUser);
      this.userForm.reset({
        role: UserRole.User
      });
    }
  }
}
