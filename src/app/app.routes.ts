import { authGuardsGuard } from './core/guards/auth-guards-guard';
import { Routes } from '@angular/router';
import { Home } from './layouts/home/home';
import { Login } from './layouts/auth/login/login';
import { Register } from './layouts/auth/register/register';
import { Notfound } from './layouts/notfound/notfound';
import { guestGuardsGuard } from './core/guards/guest-guards-guard';

export const routes: Routes = [

    {
        path: "", component: Home, title: "Home", canActivate: [authGuardsGuard]
    },
    {
        path: "home", component: Home, title: "Home", canActivate: [authGuardsGuard]
    },
    {
        path: "login", component: Login, title: "Login", canActivate: [guestGuardsGuard]
    },
    {
        path: "register", component: Register, title: "Register", canActivate: [guestGuardsGuard]
    },
    {
        path: "**", component: Notfound, title: "Not Found"
    },
];
