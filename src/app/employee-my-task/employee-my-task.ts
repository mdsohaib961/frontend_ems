import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { TaskModel } from '../models/employee';

// Angular Material modules
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-employee-my-task',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatIconModule],
  templateUrl: './employee-my-task.html',
  styleUrls: ['./employee-my-task.css']
})
export class EmployeeMyTask implements OnInit {
  
  displayedColumns: string[] = [
    'project', 
    'title', 
    'assignedTo', 
    'startDate', 
    'endDate', 
    'priority', 
    'module', 
    'subModule', 
    'screen',
    'Description',
    'AttachmentDoc'
    
  ];

  dataSource = new MatTableDataSource<TaskModel>();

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
    const email = localStorage.getItem('email');
    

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
    const deletedBy = localStorage.getItem('email');

    const reason = prompt('Please enter a reason for deleting this task:');
    if (!reason) return;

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
        alert(res);
        this.taskModelResponse(); // ✅ refresh after delete
      },
      error: (err) => {
        console.error('Delete failed:', err);
        alert('Failed to delete the task');
      }
    });
  }

}
