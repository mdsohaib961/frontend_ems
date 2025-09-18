import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, NgModule, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { TaskModel } from '../models/employee';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-task-list',
   imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

  displayedColumns: string[] = ['project', 'title', 'assignedTo', 'startDate', 'endDate', 'priority', 'module', 'subModule', 'screen','Description','AttachmentDoc','DeleteAttchment'];

dataSource = new MatTableDataSource<TaskModel>();

   staticTasks: TaskModel[] = [];

  private apiUrl = 'http://localhost:9000/api/assigntasks/getAssignTask';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
      this.taskModelResponse();
      }
  taskModelResponse() {
   const token = localStorage.getItem('token');
    const email =localStorage.getItem('email');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

      this.http.get<TaskModel[]>(`${this.apiUrl}?email=${email}`, { headers }).subscribe({
  next: (tasks: TaskModel[]) => {
    console.log('API Response:', tasks);
    this.dataSource.data = tasks;
  },
  error: (err: any) => {
    console.error('Failed to fetch tasks', err);
  }
});
 
  }
 isImage(filename: string): boolean {
  const ext = filename?.toLowerCase();
  return ext.endsWith('.png') || ext.endsWith('.jpg') || ext.endsWith('.jpeg') || ext.endsWith('.gif');
}

openFilePopup(filename: string): void {
  const url = 'http://localhost:9000/attachments/' + filename;
  window.open(url, '_blank', 'width=800,height=600,resizable=yes,scrollbars=yes');
}
     deleteAttachment(id: number): void {
  const token = localStorage.getItem('token');
  const deletedBy = localStorage.getItem('email'); // or 'alias' or whatever you stored

  const reason = prompt('Please enter a reason for deleting this task:');
  if (!reason) {
   // alert('Deletion cancelled. Reason is required.');
    return;
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  const url = `http://localhost:9000/api/assigntasks/delete`;

  const body = {
    taskId: id,
    reason: reason,
    deletedBy: deletedBy
  };

  this.http.post(url, body, { headers, responseType: 'text' }).subscribe({
    next: (res) => {
      alert(res); // "Task deleted successfully."
      // Refresh task list if needed
    },
    error: (err) => {
      console.error('Delete failed:', err);
      alert('Failed to delete the task');
    }
  });
}
    
  }
