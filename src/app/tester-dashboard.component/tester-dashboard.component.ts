import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tester-dashboard.component',
  imports: [CommonModule ],
  templateUrl: './tester-dashboard.component.html',
  styleUrl: './tester-dashboard.component.css'
})
export class TesterDashboardComponent {
goToTasks() {
throw new Error('Method not implemented.');
}
assigned = {
    pending: 8,
    completed: 12
  };

  bugReports = {
    open: 5,
    closed: 3
  };

  testProgress = {
    executed: 18,
    total: 30
  };

  retesting = ['Bug #2331', 'Bug #2124', 'Bug #1987'];
employeeName: any;
lastLogin: any;
}
