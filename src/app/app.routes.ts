import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { AdminLoginComponent } from './pages/auth/admin-login/admin-login.component';
import { ItemListComponent } from './pages/items/item-list/item-list.component';
import { ItemDetailComponent } from './pages/items/item-detail/item-detail.component';
import { ItemFormComponent } from './pages/items/item-form/item-form.component';
import { MyDashboardComponent } from './pages/student/my-dashboard/my-dashboard.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'items', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'items', component: ItemListComponent },
  { path: 'items/new', component: ItemFormComponent, canActivate: [authGuard] },
  { path: 'items/:id', component: ItemDetailComponent },
  { path: 'items/:id/edit', component: ItemFormComponent, canActivate: [authGuard] },
  { path: 'my-dashboard', component: MyDashboardComponent, canActivate: [authGuard] },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: 'items' }
];
