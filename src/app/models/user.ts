export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;  // ← Nuevo campo opcional
}

export enum UserRole {
  Admin = 'admin',
  User = 'user',
  Guest = 'guest'
}
