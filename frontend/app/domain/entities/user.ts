export type UserRole = 'CLIENT' | 'ADMIN' | 'SUPER_ADMIN' | 'CHEF' | 'DELIVERY';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  profileImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

