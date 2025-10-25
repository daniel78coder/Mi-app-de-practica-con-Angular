import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { User, UserRole } from '../../models/user';
import { ApiResponse } from '../../models/api-response';
import { StorageService } from '../storage/storage.service'; // ← Nuevo import

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = environment.apiUrl;
  private appName = environment.appName;
  private users: User[] = [];

  constructor(private storageService: StorageService) { // ← Inyectar storage
    this.loadUsersFromStorage();
  }

  private loadUsersFromStorage() {
    const savedUsers = this.storageService.getUsers();

    if (savedUsers.length > 0) {
      // Usar usuarios guardados
      this.users = savedUsers;
      console.log(`[${this.appName}] Usuarios cargados desde storage:`, this.users.length);
    } else {
      // Usar datos por defecto
      this.users = this.getDefaultUsers();
      this.saveUsersToStorage();
      console.log(`[${this.appName}] Usando datos por defecto`);
    }
  }

  private getDefaultUsers(): User[] {
    return [
      {
        id: 1,
        name: 'Juan Pérez',
        email: 'juan@email.com',
        role: UserRole.Admin,
        phone: '1234567890'
      },
      {
        id: 2,
        name: 'María García',
        email: 'maria@email.com',
        role: UserRole.User,
        phone: '0987654321'
      },
      {
        id: 3,
        name: 'Carlos López',
        email: 'carlos@email.com',
        role: UserRole.User
      }
    ];
  }

  private saveUsersToStorage() {
    this.storageService.setUsers(this.users);
  }

  private generateId(): number {
    return this.users.length > 0
      ? Math.max(...this.users.map(u => u.id)) + 1
      : 1;
  }

  getUsers(): ApiResponse<User[]> {
    if (environment.features.enableDebug) {
      console.log(`[${this.appName}] Obteniendo usuarios desde: ${this.apiUrl}`);
    }

    return {
      data: [...this.users], // Retorna copia
      success: true,
      message: 'Usuarios obtenidos correctamente',
      timestamp: new Date()
    };
  }

  addUser(user: User): ApiResponse<User> {
    if (environment.features.enableDebug) {
      console.log(`[DEBUG] Agregando usuario:`, user);
    }

    const newUser = {
      ...user,
      id: this.generateId()
    };

    this.users.push(newUser);
    this.saveUsersToStorage(); // ← Guardar en storage

    return {
      data: newUser,
      success: true,
      message: 'Usuario agregado correctamente',
      timestamp: new Date()
    };
  }

  clearUsers(): ApiResponse<null> {
    const userCount = this.users.length;
    this.users = [];
    this.saveUsersToStorage(); // ← Actualizar storage

    return {
      data: null,
      success: true,
      message: `${userCount} usuarios eliminados`,
      timestamp: new Date()
    };
  }

  getUserCount(): number {
    return this.users.length;
  }

  // Nuevo método para verificar si hay datos persistentes
  hasPersistentData(): boolean {
    return this.storageService.hasSavedData();
  }
}
