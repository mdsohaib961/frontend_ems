import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Employee } from '../models/employee';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { EditEmployeeComponent } from '../edit-employee.ts/edit-employee.ts';

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatInputModule, MatIconModule, FormsModule],
  templateUrl: './employee-directory.component.html',
  styleUrls: ['./employee-directory.component.css']
})
export class EmployeeDirectoryComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  searchTerm: string = '';

  private apiUrl = 'http://localhost:9000/api/auth/registredEmployees'; 
 
  constructor(private http: HttpClient, private Router: Router,private dialog: MatDialog) {}

  ngOnInit(): void {
    this.filterEmployees(); 
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Authentication token not found!');
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.get<any>(this.apiUrl, { headers }).subscribe({
       
      
      next: (data: Employee[]) => { 
        console.log('API Response anilkumar:', data);
        this.employees = data;
        this.filteredEmployees = data;
      },
      error: (err: any) => {
        console.error('API error:', err);
        alert('Failed to load employee data.');
      }
    });
  }

onImageError(event: any) {
  event.target.src = 'assets/default-user.png'; // fallback image
}
  filterEmployees(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredEmployees = this.employees.filter(emp =>
      emp.name.toLowerCase().includes(term)
    );
  }



  editEmployee(emp: any) {
    this.dialog.open(EditEmployeeComponent, {
      width: '400px',
      //data: emp   // pass employee details to dialog
      data: { ...emp } 
    });
  }
}