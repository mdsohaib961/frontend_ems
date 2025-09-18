import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from "@angular/material/select";
import { MatButtonModule } from "@angular/material/button";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-submit-timesheet',
  standalone: true,   // ✅ mark as standalone
  imports: [
    CommonModule,          // ✅ use this instead of BrowserModule
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './submit-timesheet.component.ts.html',
  styleUrls: ['./submit-timesheet.component.ts.css']
})
export class SubmitTimesheetComponent {
  timesheetForm: FormGroup;

  projects = ['Project A', 'Project B', 'Project C'];
  tasks = ['Development', 'Testing', 'Documentation'];

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {
    this.timesheetForm = this.fb.group({
      date: ['', Validators.required],
      project: ['', Validators.required],
      task: ['', Validators.required],
      hours: ['', [Validators.required, Validators.min(1), Validators.max(12)]],
      comments: ['']
    });
  }

  onSubmit() {
    if (this.timesheetForm.valid) {
      console.log('Timesheet Submitted:', this.timesheetForm.value);
      this.snackBar.open('Timesheet submitted for manager approval ✅', 'Close', {
        duration: 3000
      });
      this.timesheetForm.reset();
    } else {
      this.snackBar.open('Please fill all required fields correctly ❌', 'Close', {
        duration: 3000
      });
    }
  }
}
