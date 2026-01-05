import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { AdminDashboardComponent } from './modules/admin/components/admin-dashboard/admin-dashboard.component';
import { AdminNotificationComponent } from './modules/admin/components/admin-notification/admin-notification.component';
import { AdminReportManagementComponent } from './modules/admin/components/admin-report-management/admin-report-management.component';
import { AdminUserManagementComponent } from './modules/admin/components/admin-user-management/admin-user-management.component';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SidebarComponent,
    FooterComponent,
    AdminDashboardComponent,
    AdminNotificationComponent,
    AdminReportManagementComponent,
    AdminUserManagementComponent
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
