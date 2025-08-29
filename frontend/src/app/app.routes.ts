import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { AdhesionComponent } from './components/adhesion/adhesion.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { GUsersComponent } from './components/dashboard/g-users/g-users.component';
import { ActualitesComponent } from './components/actualites/actualites.component';
import { AuthGuard } from './guards/auth.guard';
import { ActivitesComponent } from './components/activites/activites.component';
import { GNewsComponent } from './components/dashboard/g-news/g-news.component';
import { GAdhesionComponent } from './components/dashboard/g-adhesion/g-adhesion.component';
import { GActivitiesComponent } from './components/dashboard/g-activities/g-activities.component';
import { GCafeMathematiqueComponent } from './components/dashboard/g-cafe-mathematique/g-cafe-mathematique.component';
import { DetailActiviteComponent } from './components/detail-activite/detail-activite.component';
import { DetailActualiteComponent } from './components/detail-actualite/detail-actualite.component';
import { DetailCafeMathematiqueComponent } from './components/detail-cafe-mathematique/detail-cafe-mathematique.component';
import { CafeMathematiqueComponent } from './components/cafe-mathematique/cafe-mathematique.component';
import { GDashboardComponent } from './components/dashboard/g-dashboard/g-dashboard.component';

export const routes: Routes = [
    {
        path: '' ,
        component: HomeComponent,
    },
    {
        path: 'activities',
        component:ActivitesComponent
    },
    { 
        path: 'activities/:id', 
        component: DetailActiviteComponent 
    },
    {
        path: 'about-us' ,
        component: AboutUsComponent,
    },
    {
        path: 'membership',
        component: AdhesionComponent,
    },
    {
        path: 'news',
        component: ActualitesComponent,
    },
    { 
        path: 'news/:id', 
        component: DetailActualiteComponent 
    },
    {
        path: 'login',
        component: LoginComponent,
    },
    { 
        path: 'cafe-mathematique', 
        component: CafeMathematiqueComponent,
    },
    { 
        path: 'cafe-mathematique/:id', 
        component: DetailCafeMathematiqueComponent,
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [AuthGuard],
        children: [
            {
                path: '',
                redirectTo: 'users',
                pathMatch: 'full'
            },
            {
                path: 'mydashboard',
                component: GDashboardComponent,
            },
            {
                path: 'users',
                component: GUsersComponent,
                canActivate: [AuthGuard]
            },
            {
                path: 'news',
                component: GNewsComponent
            },
            {
                path: 'activities',
                component: GActivitiesComponent
            },
            {
                path: 'cafe-mathematique',
                component: GCafeMathematiqueComponent
            },
            {
                path: 'adhesions',
                component: GAdhesionComponent
            }
        ]
    }
];
