import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-notification',
  templateUrl: './admin-notification.component.html',
  styleUrls: ['./admin-notification.component.css']
})
export class AdminNotificationComponent implements OnInit {
  notifications = [
    { title: 'System Update', time: '2 hours ago' },
    { title: 'New User Registered', time: '5 hours ago' },
    { title: 'Report Submitted', time: '1 day ago' }
  ];

  constructor() {}

  ngOnInit(): void {}
}
