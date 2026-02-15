import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';

import { ComplaintListComponent } from './features/complaints/complaint-list/complaint-list.component';
import { ComplaintCreateComponent } from './features/complaints/complaint-create/complaint-create.component';
import { ComplaintDetailsComponent } from './features/complaints/complaint-details/complaint-details.component';

import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [

  // 🔐 Login (default page)
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // 🛡 Protected Routes (after login)
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

  { path: 'complaints', component: ComplaintListComponent, canActivate: [AuthGuard] },
  { path: 'complaints/create', component: ComplaintCreateComponent, canActivate: [AuthGuard] },
  { path: 'complaints/details/:id', component: ComplaintDetailsComponent, canActivate: [AuthGuard] },

  // ❌ Wildcard fallback
  { path: '**', redirectTo: 'login' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
