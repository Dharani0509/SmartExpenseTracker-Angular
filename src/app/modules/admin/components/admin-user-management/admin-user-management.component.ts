import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-user-management',
  templateUrl: './admin-user-management.component.html',
  styleUrls: ['./admin-user-management.component.css']
})
export class AdminUserManagementComponent implements OnInit {
  users = [
    { name: 'John Doe', role: 'Admin' },
    { name: 'Jane Smith', role: 'Editor' },
    { name: 'Bob Brown', role: 'Viewer' }
  ];

  constructor() {}

  ngOnInit(): void {}
}
