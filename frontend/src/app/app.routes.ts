import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { AdhesionComponent } from './components/adhesion/adhesion.component';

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
    }
];
