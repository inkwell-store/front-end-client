import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { AccountCreation } from './pages/account-creation/account-creation';
import { Home } from './pages/home/home';
import { CustomerAddress } from './pages/customer-address/customer-address';
import { CustomerProfile } from './pages/customer-profile/customer-profile';
import { CustomerSettings } from './pages/customer-settings/customer-settings';
import { NotFound } from './pages/not-found/not-found';
import { Author } from './pages/author/author';
import { validNumberPathParameterGuard } from './guards/valid-number-path-parameter-guard';

export const routes: Routes = [


    {
        path: "auth",
        loadComponent: () => import('./pages/auth/auth').then((c) => c.Auth),
        children: [
            { path: '', redirectTo: 'login', pathMatch: 'full'},
            { path: 'login', component: Login },
            { path: 'create-account', component: AccountCreation },
        ]
    },


    {
        path: 'store',
        loadComponent: () => import('./pages/store/store').then((c) => c.Store),
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full'},
            { path: 'home', component: Home },
            { path: 'authors', redirectTo: 'home', pathMatch: 'full'},
            { path: 'authors/:author-id', component: Author, canActivate: [validNumberPathParameterGuard], },
        ]
    },


    {
        path: 'dashboard',
        loadComponent: () => import('./pages/customer-dashboard/customer-dashboard').then((c) => c.CustomerDashboard),
        children: [
            { path: '', redirectTo: 'profile', pathMatch: 'full'},
            { path: 'addresses', component: CustomerAddress },
            { path: 'profile', component: CustomerProfile },
            { path: 'settings', component: CustomerSettings }
        ]
    },


    { path: "not-found", component: NotFound },
    { path: '', redirectTo: 'store', pathMatch: 'full' },
    { path: "**", redirectTo: 'not-found', pathMatch: 'full' }

];
