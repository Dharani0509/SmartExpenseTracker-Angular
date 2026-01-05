// admin.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import Components
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { AdminNotificationComponent } from './components/admin-notification/admin-notification.component';
import { AdminReportManagementComponent } from './components/admin-report-management/admin-report-management.component';
import { AdminUserManagementComponent } from './components/admin-user-management/admin-user-management.component';

// Import AdminRoutingModule
import { AdminRoutingModule } from './admin-routing.module';

@NgModule({
  declarations: [
    AdminDashboardComponent,
    AdminNotificationComponent,
    AdminReportManagementComponent,
    AdminUserManagementComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule {}
