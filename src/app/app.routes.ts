import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Register } from './register/register';
import { Loading } from './loading/loading';
import { Forgotpassward } from './forgotpassward/forgotpassward';
import { NgModule } from '@angular/core';
import { CreateTask } from './create-task/create-task';
import { Menu } from './menu/menu';
import { ViewTimesheets } from './view-timesheets/view-timesheets';   
import { ProjectOverviewComponent } from './project-overview.component/project-overview.component'; 
import { EmployeeDirectoryComponent } from './employee-directory.component/employee-directory.component'; 
import { EmployeeDashboardComponent } from './employee-dashboard.component/employee-dashboard.component'; 
import { TaskListComponent } from './task-list.component/task-list.component'; 
import { RegistredEmployeeList } from './registred.employee.list/registred.employee.list'; 
import { AuthGuard } from './auth-guard';
import { EmployeeMyTask } from './employee-my-task/employee-my-task';
import { AllTaskComponent } from './all-task-component/all-task-component';
import { TesterDashboardComponent } from './tester-dashboard.component/tester-dashboard.component';
import { SubmitTimesheetComponent } from './submit-timesheet.component.ts/submit-timesheet.component.ts';
import { MyProjectsComponent } from './my-projects.component.ts/my-projects.component.ts';
import { UpdateProfileComponent } from './update-profile.component/update-profile.component';


// sohaib


export const routes: Routes = [
  { path: '', component: Loading },  
   { path: 'dashboard', component: Dashboard , canActivate:[AuthGuard]},  
   
  { path: 'login', component: Login } ,
  { path: 'register', component: Register } ,
  { path: 'forgotpassward', component: Forgotpassward } ,
  { path: 'menu', component: Menu , canActivate:[AuthGuard]},
  { path: 'create-task', component: CreateTask, canActivate:[AuthGuard] },
  { path: 'view-timesheets', component: ViewTimesheets , canActivate:[AuthGuard]},
  { path: 'project-overview.component', component: ProjectOverviewComponent, canActivate:[AuthGuard] },
  { path: 'employee-directory.component', component: EmployeeDirectoryComponent , canActivate:[AuthGuard]},
  { path: 'employee-dashboard.component', component: EmployeeDashboardComponent, canActivate:[AuthGuard] },
   { path: 'task-list.component', component: TaskListComponent, canActivate:[AuthGuard] },
   {path : 'registred.employee.list',component:RegistredEmployeeList, canActivate:[AuthGuard]},
   {path : 'employee-my-task',component:EmployeeMyTask, canActivate:[AuthGuard]},
   {path : 'all-task-component',component:AllTaskComponent, canActivate:[AuthGuard]},
   {path : 'tester-dashboard.component',component:TesterDashboardComponent, canActivate:[AuthGuard]},
    {path : 'submit-timesheet.component',component:SubmitTimesheetComponent, canActivate:[AuthGuard]},
    {path : 'my-projects.component',component:MyProjectsComponent, canActivate:[AuthGuard]},
    {path : 'update-profile.component',component:UpdateProfileComponent, canActivate:[AuthGuard]}


];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }