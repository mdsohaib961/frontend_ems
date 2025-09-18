import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { ProjectService } from '../services/project.service';

@Component({
  selector: 'app-project-overview',
  standalone: true,
  templateUrl: './project-overview.component.html',
  styleUrls: ['./project-overview.component.css'],
  imports: [
    CommonModule, // Required for *ngIf, *ngFor, [ngClass]
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
    MatTableModule,
    NgClass, MatCardModule, MatIconModule
  ]
})

export class ProjectOverviewComponent {
  project: any = null;
  completedTasks = 0;
  totalTasks = 0;
  progressPercent = 0;

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projectService.getProjectOverview().subscribe((data: any) => {
      this.project = data;

      if (this.project && this.project.tasks && Array.isArray(this.project.tasks)) {
        this.totalTasks = this.project.tasks.length;
        this.completedTasks = this.project.tasks.filter((t: { status: string; }) => t.status === 'Completed').length;
        this.progressPercent = this.totalTasks > 0 
          ? Math.round((this.completedTasks / this.totalTasks) * 100) 
          : 0;
      }
    });
  }
}
