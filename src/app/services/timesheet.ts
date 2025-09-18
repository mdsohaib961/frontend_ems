


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Timesheet {

  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:8080/api/timesheets';


  saveTimesheet(timesheet: any): Observable<any> {
    return this.http.post(this.apiUrl, timesheet);
  }

  //getTimesheets(employeeId: number): Observable<any[]> {
    //return this.http.get<any[]>(`${this.apiUrl}/${employeeId}`);
  //}

  // Sample mock data (replace with actual API call if needed)
getTimesheets(): Observable<any[]> {
  const mockData = [
    { employee: 'John Doe', date: '2025-06-11', hours: 8, project: 'Alpha', status: 'Approved' },
    { employee: 'Jane Smith', date: '2025-06-10', hours: 6, project: 'Beta', status: 'Pending' },
  ];
  return of(mockData); // mock data for now
}

}
