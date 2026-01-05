// admin-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import components

import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { AdminNotificationComponent } from './components/admin-notification/admin-notification.component';
import { AdminReportManagementComponent } from './components/admin-report-management/admin-report-management.component';
import { AdminUserManagementComponent } from './components/admin-user-management/admin-user-management.component';

const routes: Routes = [
  { path: '', component: AdminDashboardComponent },
  { path: 'notifications', component: AdminNotificationComponent },
  { path: 'reports', component: AdminReportManagementComponent },
  { path: 'users', component: AdminUserManagementComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
