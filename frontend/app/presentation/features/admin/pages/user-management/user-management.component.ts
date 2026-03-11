import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../../../application/services/admin.service';
import { User } from '../../../../../domain/entities/user';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  private adminService = inject(AdminService);

  users$ = this.adminService.users$;
  searchTerm = '';
  selectedRole = 'ALL';

  ngOnInit(): void {
    this.adminService.getAllUsers().subscribe();
  }

  updateRole(user: User, newRole: string): void {
    if (confirm(`¿Cambiar rol de ${user.name} a ${newRole}?`)) {
      this.adminService.updateUserRole(user.id, newRole).subscribe({
        next: () => {
          alert('Rol actualizado exitosamente');
        },
        error: () => {
          alert('Error al actualizar el rol');
        },
      });
    }
  }

  getRoleBadgeClass(role: string): string {
    const classes: Record<string, string> = {
      'CLIENT': 'badge-client',
      'ADMIN': 'badge-admin',
      'SUPER_ADMIN': 'badge-super-admin',
    };
    return classes[role] || 'badge-client';
  }

  getRoleLabel(role: string): string {
    const labels: Record<string, string> = {
      'CLIENT': 'Cliente',
      'ADMIN': 'Administrador',
      'SUPER_ADMIN': 'Super Admin',
    };
    return labels[role] || role;
  }
}

