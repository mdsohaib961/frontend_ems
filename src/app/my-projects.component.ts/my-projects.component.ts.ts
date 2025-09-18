import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-my-projects',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule,
    MatExpansionModule,
    MatChipsModule,
    MatIconModule
  ],
  templateUrl: './my-projects.component.ts.html',
  styleUrl: './my-projects.component.ts.css'
})
export class MyProjectsComponent {
  projects = [
    {
      name: 'Project Alpha',
      description: 'A healthcare management system to track patients and doctors.',
      deadline: '2025-09-30',
      progress: 70,
      team: ['Alice', 'Bob', 'Charlie'],
      tasks: ['Frontend UI', 'Backend APIs', 'Testing'],
      milestones: ['MVP Release', 'User Feedback', 'Final Launch']
    },
    {
      name: 'Project Beta',
      description: 'An employee tracking tool similar to Jira.',
      deadline: '2025-10-15',
      progress: 45,
      team: ['David', 'Eva'],
      tasks: ['Login Module', 'Dashboard', 'Reports'],
      milestones: ['Prototype', 'Beta Testing']
    }
  ];
}
