import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';



@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    HttpClientModule
  ]
})
export class Login {
  [x: string]: any;
  loginForm: FormGroup;

constructor(
  private fb: FormBuilder,
   private http: HttpClient,
  private router: Router            // ✅ inject Router here
  
) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
  

  
 onLogin() {
  const loginData = this.loginForm.value;

  this.http.post<{
    role: string;
    userEntity: any;
    email(arg0: string, email: any): unknown; token: string 
}>(
    'http://localhost:9000/api/auth/login',
    loginData,
    { headers: { 'Content-Type': 'application/json' } } // explicitly set headers
  ).subscribe({
    next: (response) => {
      console.log('Login success', response);
      localStorage.setItem('token', response.token);
         localStorage.setItem('email', response.userEntity.email);
         console.log('User Role:', response.userEntity.role);
       if(response.userEntity.role == 'ADMIN') {
      this.router.navigate(['/dashboard']);
       }else if(response.userEntity.role == 'EMPLOYEE') {
      this.router.navigate(['/employee-dashboard.component']);
       }else if(response.userEntity.role == 'TESTER') {
      this.router.navigate(['/tester-dashboard.component']);
        }
    },
    error: (err) => {
      console.error('Login failed', err);
      alert('Invalid credentials. Please try again.');
    }
  });
}



  goToRegister() {
  this.router.navigate(['/register']);
}

  
goToForgotPassword() {
  this.router.navigate(['/forgotpassward']);
}
}
