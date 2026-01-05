import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  // Mock data for notifications
  private notifications = [
    { title: 'System Update', time: '2 hours ago' },
    { title: 'New User Registered', time: '5 hours ago' },
    { title: 'Report Submitted', time: '1 day ago' }
  ];

  // Mock data for reports
  private reports = [
    { title: 'Sales Report', description: 'Monthly sales data for October' },
    { title: 'User Feedback', description: 'Analysis of user feedback trends' },
    { title: 'System Logs', description: 'System performance and error logs' }
  ];

  // Mock data for users
  private users = [
    { name: 'John Doe', role: 'Admin' },
    { name: 'Jane Smith', role: 'Editor' },
    { name: 'Bob Brown', role: 'Viewer' }
  ];

  constructor() {}

  // Method to fetch notifications
  getNotifications(): Observable<any[]> {
    return of(this.notifications);
  }

  // Method to fetch reports
  getReports(): Observable<any[]> {
    return of(this.reports);
  }

  // Method to fetch users
  getUsers(): Observable<any[]> {
    return of(this.users);
  }

  // Example of adding a new user
  addUser(user: { name: string; role: string }): void {
    this.users.push(user);
  }
}
