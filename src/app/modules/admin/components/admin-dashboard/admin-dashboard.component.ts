import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-admin-dashboard',
    templateUrl: './admin-dashboard.component.html',
    styleUrls: ['./admin-dashboard.component.css']
  })

export class AdminDashboardComponent implements OnInit {
  totalUsers: number = 0;
  totalNotifications: number = 0;
  totalReports: number = 0;

  constructor() {}

  ngOnInit(): void {
    // Mock data - replace with API calls
    this.totalUsers = 125;
    this.totalNotifications = 45;
    this.totalReports = 12;
  }
}
