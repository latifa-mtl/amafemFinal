import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { AdhesionComponent } from './components/adhesion/adhesion.component';
import { ActiviteComponent } from './components/activite/activite.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {
        path:'' ,
        component:HomeComponent,
    },
    {
        path:'about-us' ,
        component:AboutUsComponent,
    },
    {
        path:"membership",
        component: AdhesionComponent,
    },
    {
        path:"activites",
        component:ActiviteComponent
    },
    {
        path:"login",
        component:LoginComponent
    }
];
