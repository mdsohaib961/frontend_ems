import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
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
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AllTasksDialogComponent } from '../all-tasks-dialog/all-tasks-dialog';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-create-task',
 imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,CommonModule,MatDatepickerModule,MatNativeDateModule,MatDatepickerInput,FormsModule ,MatOptionModule,MatSelectModule ,MatIconModule     
    
  ],
  templateUrl: './create-task.html',
  styleUrl: './create-task.css'
})

export class CreateTask {
   taskForm: FormGroup;
  selectedFile: any;
  dateValidator: any;

modules: any[] = [];
subModules: string[] = [];
screens: string[] = [];
assignedUsers: any[] = [];
projects: any[] = [];

  constructor(private fb: FormBuilder,private http: HttpClient,private dialog: MatDialog) {
     this.taskForm = this.fb.group({
    project: ['', [Validators.required, Validators.maxLength(100)]],
    title: ['', [Validators.required, Validators.maxLength(100)]],
    assignedTo: ['', [Validators.required, Validators.maxLength(50)]],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    priority: ['', Validators.required],
    module: ['', [Validators.required, Validators.maxLength(100)]],
    subModule: ['', [Validators.required, Validators.maxLength(100)]],
    screen: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
  }, {
    validators: this.dateValidator
  });

  }



onFileSelected(event: any): void {
  const file: File = event.target.files[0];
  const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/png', 'image/jpeg'];

  if (file && allowedTypes.includes(file.type) && file.size <= 5 * 1024 * 1024) {
    this.selectedFile = file;
    console.log('Selected file: if', this.selectedFile);
  } else {
    alert('Invalid file type or size exceeds 5MB');
    this.selectedFile = null;
    console.log('Selected file: else', this.selectedFile);
  }
}
 onSubmit(): void {
  if (this.taskForm.invalid) return;

  const formData = new FormData();
  const formValue = this.taskForm.value;

  formData.append('project', formValue.project);
  formData.append('taskTitle', formValue.title);
  formData.append('description', formValue.description);
  formData.append('assignedTo', formValue.assignedTo);
  formData.append('priority', formValue.priority);
  formData.append('module', formValue.module);
  formData.append('subModule', formValue.subModule);
  formData.append('screen', formValue.screen);
  formData.append('startDate', formValue.startDate.toISOString().split('T')[0]);
  formData.append('endDate', formValue.endDate.toISOString().split('T')[0]);
 // formData.append('taskTitle', this.taskForm.get('taskTitle')?.value);
formData.append('startDate', this.taskForm.get('startDate')?.value);
formData.append('endDate', this.taskForm.get('endDate')?.value);
  if (this.selectedFile) {
    formData.append('attachment', this.selectedFile); // 'file' must match backend parameter name
    console.log('Selected ', this.selectedFile);
  }


  //alert(this.selectedFile);


   const token = localStorage.getItem('token');

  // ✅ Set up headers
  const headers = {
    Authorization: `Bearer ${token}` // Bearer scheme
  };
 formData.forEach((value, key) => {
  console.log(key, value);
});
 
 this.http.post('http://localhost:9000/api/assigntasks/create', formData, { headers }).subscribe({
  next: (res: any) => {
    console.log('Task submitted!', res);
    this.taskForm.reset();
    this.selectedFile = null;
    alert('Task created successfully!');
  },
  error: (err: any) => {
    console.error('Error submitting task:', err);
    alert('Task submission failed.');
  }
});
}


datalidator(group: FormGroup): { [key: string]: any } | null {
  const start = group.get('startDate')?.value;
  const end = group.get('endDate')?.value;
  return start && end && new Date(start) > new Date(end) ? { dateMismatch: true } : null;
}

ngOnInit(): void {
  this.taskForm = this.fb.group({
    project: ['', [Validators.required, Validators.maxLength(100)]],
    title: ['', [Validators.required, Validators.maxLength(100)]],
    assignedTo: ['', [Validators.required]],
    endDate: ['', Validators.required],       // ✅ Add this
    startDate: ['', Validators.required],      // ✅ And this
    priority: ['', Validators.required],
    module: ['', Validators.required],
    subModule: ['', Validators.required],
    screen: ['', Validators.required],
    description: ['', Validators.maxLength(500)]
    
  }, {
    validators: this.dateValidator
  });
  this.fetchModules();
   this.fetchSubModules();
  this.fetchScreens();
    this.fetchAssignedUsers();
      this.fetchProjects();

}

fetchProjects(): void {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  this.http.get<any[]>('http://localhost:9000/api/assigntasks/getAllProjects', { headers })
    .subscribe({
      next: (data) => {
        this.projects = data;
        console.log('Projects:', this.projects);
      },
      error: (err) => {
        console.error('Error fetching projects:', err);
      }
    });
}
fetchAssignedUsers(): void {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  this.http.get<any[]>('http://localhost:9000/api/assigntasks/getname', { headers })
    .subscribe({
      next: (data) => {
        this.assignedUsers = data;
        console.log('Users:', data);
      },
      error: (err) => {
        console.error('Error fetching assigned users:', err);
      }
    });
}
  fetchScreens(): void {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  this.http.get<string[]>('http://localhost:9000/api/assigntasks/getcreateDesc', { headers })
    .subscribe({
      next: (data) => {
        const upperCaseData = data.map(item => item.toUpperCase());
      this.screens = upperCaseData;
      },
      error: (err) => {
        console.error('Error fetching screens:', err);
      }
    });
}
 fetchSubModules(): void {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  this.http.get<string[]>('http://localhost:9000/api/assigntasks/getprocessDescription', { headers })
    .subscribe({
      next: (data) => {
        this.subModules = data;
      },
      error: (err) => {
        console.error('Error fetching sub modules:', err);
      }
    });
}

  fetchModules() {
       const token = localStorage.getItem('token');

     const headers = {
    Authorization: `Bearer ${token}` // Bearer scheme
  };
  this.http.get<any[]>('http://localhost:9000/api/assigntasks/getModuleDescription',{headers}).subscribe(data => {
    this.modules = data;
    //console.log('Modules fetched:', this.modules);
  });
}

  openTaskDialog(): void {
  const dialogRef = this.dialog.open(AllTasksDialogComponent, {
    width: '800px'
  });

  dialogRef.afterClosed().subscribe(task => {
    if (task) {
      this.taskForm.patchValue({
        project:task.project,
        title:task.taskTitle,
        priority:task.priority,
        module: task.module,
        subModule: task.subModule,
        screen: task.screen,
        description: task.description
      });

      // Optional: If attachment exists and should be auto-inserted
      if (task.attachmentPath) {
        // Just reference for now; actual upload logic may differ
        this.selectedFile = {
          name: task.attachmentPath.split('/').pop(),
          path: task.attachmentPath
        };
      }
    }
  });
}


}

