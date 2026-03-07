import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../../../application/services/admin.service';
import { AuthService } from '../../../../../application/services/auth.service';
import { DashboardMetrics } from '../../../../../domain/entities/dashboard-metrics';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private authService = inject(AuthService);

  metrics$ = this.adminService.dashboardMetrics$;
  currentUser$ = this.authService.currentUser$;

  ngOnInit(): void {
    this.adminService.getDashboardMetrics().subscribe();
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'PENDING': '#FFA500',
      'PREPARING': '#2196F3',
      'DISPATCHED': '#9C27B0',
      'DELIVERED': '#4CAF50',
      'CANCELLED': '#F44336',
    };
    return colors[status] || '#999';
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'PENDING': 'Pendiente',
      'PREPARING': 'Preparando',
      'DISPATCHED': 'Enviado',
      'DELIVERED': 'Entregado',
      'CANCELLED': 'Cancelado',
    };
    return labels[status] || status;
  }
}

