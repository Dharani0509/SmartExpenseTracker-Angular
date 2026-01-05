import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-report-management',
  templateUrl: './admin-report-management.component.html',
  styleUrls: ['./admin-report-management.component.css']
})
export class AdminReportManagementComponent implements OnInit {
  reports = [
    { title: 'Sales Report', description: 'Monthly sales data for October' },
    { title: 'User Feedback', description: 'Analysis of user feedback trends' },
    { title: 'System Logs', description: 'System performance and error logs' }
  ];

  constructor() {}

  ngOnInit(): void {}
}
