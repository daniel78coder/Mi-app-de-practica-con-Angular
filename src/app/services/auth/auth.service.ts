import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { ApiService } from '../api/api.service';
import { User, UserRole } from '../../models/user';
import { ApiResponse } from '../../models/api-response';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = new BehaviorSubject<User | null>(null);
  private isAuthenticated = new BehaviorSubject<boolean>(false);

  currentUser$ = this.currentUser.asObservable();
  isAuthenticated$ = this.isAuthenticated.asObservable();

  constructor(private apiService: ApiService) {
    this.checkExistingAuth();
  }

  private checkExistingAuth() {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('current_user');

    if (token && userData) {
      const user = JSON.parse(userData);
      this.currentUser.next(user);
      this.isAuthenticated.next(true);
    }
  }

  // Login
  login(credentials: LoginCredentials): Observable<ApiResponse<AuthResponse>> {
    // Simular login
    const mockUser: User = {
      id: 1,
      name: 'Usuario Demo',
      email: credentials.email,
      role: UserRole.Admin
    };

    const mockResponse: AuthResponse = {
      user: mockUser,
      token: 'mock-jwt-token-12345'
    };

    // Guardar en localStorage
    localStorage.setItem('auth_token', mockResponse.token);
    localStorage.setItem('current_user', JSON.stringify(mockResponse.user));

    this.currentUser.next(mockUser);
    this.isAuthenticated.next(true);

    return of({
      data: mockResponse,
      success: true,
      message: 'Login exitoso',
      timestamp: new Date()
    });
  }

  // Logout
  logout(): Observable<ApiResponse<null>> {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');

    this.currentUser.next(null);
    this.isAuthenticated.next(false);

    return of({
      data: null,
      success: true,
      message: 'Logout exitoso',
      timestamp: new Date()
    });
  }

  // Registrar usuario
  register(userData: Partial<User>): Observable<ApiResponse<AuthResponse>> {
    const newUser: User = {
      id: Date.now(),
      name: userData.name || 'Nuevo Usuario',
      email: userData.email || '',
      role: UserRole.User
    };

    const response: AuthResponse = {
      user: newUser,
      token: 'mock-jwt-token-' + Date.now()
    };

    return of({
      data: response,
      success: true,
      message: 'Usuario registrado correctamente',
      timestamp: new Date()
    });
  }

  // Verificar si está autenticado
  checkAuth(): boolean {
    return this.isAuthenticated.value;
  }

  // Obtener usuario actual
  getCurrentUser(): User | null {
    return this.currentUser.value;
  }

  // Verificar permisos
  hasRole(role: UserRole): boolean {
    const user = this.currentUser.value;
    return user?.role === role;
  }
}
