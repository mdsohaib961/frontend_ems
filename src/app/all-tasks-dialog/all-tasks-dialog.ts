import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatDatepickerInput } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import {HttpHeaders } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';




@Component({
  selector: 'app-all-tasks-dialog',
   imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,CommonModule,MatDatepickerModule,MatNativeDateModule,MatDatepickerInput,FormsModule ,MatOptionModule,MatSelectModule ,MatIconModule     
    ,MatTableModule
  ],
  templateUrl: './all-tasks-dialog.html',
  styleUrl: './all-tasks-dialog.css'
})
export class AllTasksDialogComponent {
  tasks: any[] = [];
  /*tasks = [
    {
      taskTitle: 'Fix login bug',
      module: 'BILLING',
      subModule: 'PAYMENT',
      screen: 'Deposit Bill Reprint',
      description: 'Fix issue where users cannot login with Google.',
      attachmentPath: 'dummy-login-bug.pdf'
    },
    {
      taskTitle: 'Improve dashboard UI',
      module: 'Dashboard',
      subModule: 'UI',
      screen: 'Home Dashboard',
      description: 'Update layout and styling for better user experience.',
      attachmentPath: ''
    }
  ];*/
  constructor(
    private http: HttpClient,
     private cdr: ChangeDetectorRef,
    private dialogRef: MatDialogRef<AllTasksDialogComponent>
  ) {}
private apiUrl = 'http://localhost:9000/api/assigntasks/getAssignTask';
  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const email =localStorage.getItem('email');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

      this.http.get<any[]>(`${this.apiUrl}?email=${email}`, { headers }).subscribe({
      next: (data) => {
        this.tasks = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error fetching tasks', err)
    });
  }
  
  onTaskDoubleClick(task: any): void {
    console.log('Double-clicked:', task);

    this.dialogRef.close(task); // Return selected task to parent
  }
}
