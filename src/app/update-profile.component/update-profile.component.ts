import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-update-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatSelectModule
  ],
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.css']
})
export class UpdateProfileComponent implements OnInit {
  profileForm: FormGroup;
  selectedFile: File | null = null;
  profilePhotoUrl: string | ArrayBuffer | null = null;

  roles = ['Developer', 'Tester', 'EMPLOYEE', 'Admin'];

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private http: HttpClient
  ) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],  // readonly email
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: [''],
      role: ['', Validators.required],
      skills: [''],
      password: ['', [Validators.minLength(6)]],
      profilePhoto: [null]
    });
  }

  ngOnInit() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('email');

    if (!token || !username) {
      this.snackBar.open('User not logged in!', 'Close', { duration: 3000 });
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `http://localhost:9000/api/UserProfile/userdetails?username=${encodeURIComponent(username)}`;

    this.http.get(url, { headers }).subscribe({
      next: (data: any) => {
        console.log('User data:', data);

        // Normalize role from backend to match roles array
        const backendRole = data.role || '';
        const normalizedRole = this.roles.find(
          role => role.toLowerCase() === backendRole.trim().toLowerCase()
        ) || '';

        this.profileForm.patchValue({
          name: data.username || '',
          email: data.email || '',
          phone: data.phoneNumber || '',
          address: data.address || '',
          role: data.role||'',
          skills: data.skills || ''
        });

        if (data.registerImage) {
          const isFullUrl = data.registerImage.startsWith('http') || data.registerImage.startsWith('data:');
          this.profilePhotoUrl = isFullUrl
            ? data.registerImage
            : `http://localhost:9000/attachments/${data.registerImage}`;
        }
      },
      error: err => {
        this.snackBar.open('Failed to load user details ❌', 'Close', { duration: 3000 });
        console.error('Error loading profile:', err);
      }
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];

    if (this.selectedFile) {
      this.profileForm.patchValue({ profilePhoto: this.selectedFile });

      // Preview the selected image
      const reader = new FileReader();
      reader.onload = (e) => {
        this.profilePhotoUrl = e.target!.result; 
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit() {
    if (this.profileForm.invalid) {
      this.snackBar.open('Please fill required fields ❌', 'Close', { duration: 3000 });
      return;
    }

    const formData = new FormData();
      const dto = { ...this.profileForm.getRawValue() };
      delete dto.profilePhoto;

      // Append the DTO as a JSON string to FormData
      formData.append('details', new Blob([JSON.stringify(dto)], { type: 'application/json' }) );

      // Append the file if selected
      if (this.selectedFile) {
        formData.append('profilePhoto', this.selectedFile);
      }

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
      
    });

    this.http.put('http://localhost:9000/api/UserProfile/update', formData, { headers }).subscribe({
      next: () => {
        this.snackBar.open('Profile updated successfully ✅', 'Close', { duration: 3000 });
        this.profileForm.reset();
        this.selectedFile = null;
        this.profilePhotoUrl = null;
        this.ngOnInit();
      },
      error: err => {
        this.snackBar.open('Profile update failed ❌', 'Close', { duration: 3000 });
        console.error('Update failed:', err);
      }
    });
  }
}
