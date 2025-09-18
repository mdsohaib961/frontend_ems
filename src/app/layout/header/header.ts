import { Component } from '@angular/core';
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule, MatMenuPanel } from '@angular/material/menu';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { MatDivider, MatDividerModule } from "@angular/material/divider";
import { CommonModule } from '@angular/common'; 




@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatDivider,  MatDividerModule , CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  about: any;
  mainMenu: any;
  
Logout: MatMenuPanel<any> | null | undefined;
profileMenu: MatMenuPanel<any> | null | undefined;
 
  user: any;
  user1:any;

    constructor(
  private http: HttpClient,
  private Router: Router
) {}
  isDashboardRoute(): boolean {
    return this.Router.url.includes('/dashboard')||this.Router.url.includes('/employee-dashboard.component')||this.Router.url.includes('/tester-dashboard.component');
  }
  loadUserProfile(): void {
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('email');

  if (!username) {
    console.error('Username not found in localStorage');
    return;
  }

  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  const url = `http://localhost:9000/api/UserProfile/userdetails?username=${encodeURIComponent(username)}`;

  this.http.get(url, { headers }).subscribe({
    next: (data: any) => {
      this.user = data;
      console.log('Name:', this.user.username);
      console.log('Email:', this.user.email);
      console.log('Phone:', this.user.username);
      console.log('Image:', this.user.registerImage);
    },
    error: (err: any) => {
      console.error('Failed to load profile:', err);
    }
  });
}
  loadUserProfile1(): void {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('email');

    if (!username) {
      console.error('Username not found in localStorage');
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `http://localhost:9000/api/UserProfile/userdetails?username=${encodeURIComponent(username)}`;

    this.http.get(url, { headers }).subscribe({
      next: (data: any) => {
        this.user1 = data;
      },
      error: (err: any) => {
        console.error('Failed to load profile:', err);
      }
    });
  }
 onLogout(): void {
   localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.Router.navigate(['/login']);
}


}
