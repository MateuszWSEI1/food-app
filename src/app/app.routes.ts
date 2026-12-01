import { Routes } from '@angular/router';
import { CustomerHome } from './components/customer-home/customer-home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Profile } from './components/profile/profile';
import { AdminRestaurants } from './components/admin-restaurants/admin-restaurants';
import { AdminUsers } from './components/admin-users/admin-users';
import { AdminUserCreate } from './components/admin-user-create/admin-user-create';
import { adminGuard, authGuard } from './guards/auth.guards';

export const routes: Routes = [
  { path: '', component: CustomerHome },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'admin/restaurants', component: AdminRestaurants, canActivate: [adminGuard] },
  { path: 'admin/users', component: AdminUsers, canActivate: [adminGuard] },
  { path: 'admin/users/new', component: AdminUserCreate, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];