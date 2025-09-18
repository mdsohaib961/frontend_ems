import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-all-task-component',

  templateUrl: './all-task-component.html',
  styleUrl: './all-task-component.css',
     imports: [CommonModule]

})
export class AllTaskComponent {
  employeeName = 'Anilkumar';
  lastLogin = '2025-06-06';
  assignedTasks = 12;
  completedTasks = 5;
  tasksDueToday = 3;
  hoursLoggedToday = 6;
  timesheetStatus = 'Submitted';
  projects = ['Project Alpha (In Progress)', 'Canteen Management (Pending Review)'];
  activityFeed = [
    'You submitted timesheet at 9:30 AM',
    'You completed task “Design Landing Page”',
    'Project “Alpha” moved to "In Review"'
  ];



  ngOnInit(): void {}

  constructor(private router: Router) {}

  goToTasks() {
    this.router.navigate(['/employee-my-task']);
  }
  

}
