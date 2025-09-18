import { Component, OnInit, TemplateRef } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; 
import { MatListItem, MatListModule } from '@angular/material/list';


@Component({

  selector: 'app-dashboard',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, RouterModule, MatMenuModule,
    MatIconModule,
    MatDividerModule, MatCardModule, CommonModule,
    MatDialogModule, MatListModule ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {


 
  user: any = {}; 

  constructor(
  private http: HttpClient,
  private Router: Router,
  private dialog: MatDialog
) {}
  ngOnInit(): void {
    this.loadUserProfile();
  }

  openHelpDialog(templateRef: any) {
    this.dialog.open(templateRef, {
      width: '500px'
    });
  }
loadUserProfile(): void {
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('email');

  if (!username) {
    console.error('Username not found in localStorage');
    return;
  }
///username
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  const url = `http://localhost:9000/api/UserProfile/userdetails?username=${encodeURIComponent(username)}`;

  this.http.get(url, { headers }).subscribe({
    next: (data: any) => {
      this.user = data;
    },
    error: err => {
      console.error('Failed to load profile:', err);
    }
  });
}

  userName: string = 'Anilkumar';        
  userRole: string = 'Admin';           
  lastLoginTime: string = '2025-06-06'; 

  chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Hours Worked',
        data: [8, 6, 7, 5, 9],
        backgroundColor: '#3f51b5'
      }
    ]
  };

  chartLabels = this.chartData.labels;
  router: any;

  


  onLogout(): void {
   localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
}
  // anilkumar
  employee = {
  name: 'Anilkumar',
  username: 'anilkumar',
  email: 'anilkumarexample.com',
  role: 'Employee',
  phoneNumber: '9876543210',
  address: '123 Main Street, City, State',
  imageUrl: 'assets/user.jpg'  
};
onImageError(event: Event) {
  (event.target as HTMLImageElement).src = 'assets/default-user.png';
}
goToTaskList() {
  this.router.navigate(['/tasks']);
}

}
