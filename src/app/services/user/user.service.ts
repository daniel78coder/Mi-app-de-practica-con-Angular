import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../api/api.service';
import { User, UserRole } from '../../models/user';
import { ApiResponse } from '../../models/api-response';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private apiService: ApiService) {}

  // Obtener todos los usuarios
  getUsers(): Observable<ApiResponse<User[]>> {
    return this.apiService.get<User[]>('users');
  }

  // Obtener usuario por ID
  getUserById(id: number): Observable<ApiResponse<User>> {
    return this.apiService.get<User>(`users/${id}`);
  }

  // Crear usuario
  createUser(user: User): Observable<ApiResponse<User>> {
    return this.apiService.post<User>('users', user);
  }

  // Actualizar usuario
  updateUser(id: number, user: User): Observable<ApiResponse<User>> {
    return this.apiService.put<User>(`users/${id}`, user);
  }

  // Eliminar usuario
  deleteUser(id: number): Observable<ApiResponse<null>> {
    return this.apiService.delete<null>(`users/${id}`);
  }

  // Cambiar rol de usuario
  changeUserRole(id: number, role: UserRole): Observable<ApiResponse<User>> {
    return this.apiService.put<User>(`users/${id}/role`, { role });
  }

  // Buscar usuarios
  searchUsers(query: string): Observable<ApiResponse<User[]>> {
    return this.apiService.get<User[]>('users/search', { q: query });
  }
}
