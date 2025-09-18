import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Timesheet } from '../services/timesheet';


@Component({
  selector: 'app-view-timesheets',
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule
  ],
  templateUrl: './view-timesheets.html',
  styleUrl: './view-timesheets.css'
})
export class ViewTimesheets {
private timesheetService = inject(Timesheet);

  displayedColumns: string[] = ['employee', 'date', 'hours', 'project', 'status'];
  dataSource: any[] = [];

  nameControl = new FormControl('');
  dateControl = new FormControl();

  ngOnInit() {
    this.loadTimesheets();
  }

  loadTimesheets() {
    this.timesheetService.getTimesheets().subscribe((data: any[]) => {
      this.dataSource = data;
    });
  }

  filter() {
    const name = this.nameControl.value?.toLowerCase();
    const date = this.dateControl.value;

    this.timesheetService.getTimesheets().subscribe((data: any[]) => {
      this.dataSource = data.filter((item: any) => {
        const matchName = name ? item.employee.toLowerCase().includes(name) : true;
        const matchDate = date ? item.date === date.toISOString().split('T')[0] : true;
        return matchName && matchDate;
      });
    });
  }
}
