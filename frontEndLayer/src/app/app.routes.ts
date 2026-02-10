import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { HomeComponent } from './features/home/home.component';
import { authGuard } from './features/auth/guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'home', component: HomeComponent },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/components/dashboard.component').then(m => m.DashboardComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/services',
        loadComponent: () => import('./features/services/pages/services-list/services-list.component').then(m => m.ServicesListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/skills',
        loadComponent: () => import('./features/skills/pages/skill-list/skill-list.component').then(m => m.SkillListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/projects',
        loadComponent: () => import('./features/projects/pages/project-list/project-list.component').then(m => m.ProjectListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/experiences',
        loadComponent: () => import('./features/experiences/pages/experience-list/experience-list.component').then(m => m.ExperienceListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/educations',
        loadComponent: () => import('./features/educations/pages/education-list/education-list.component').then(m => m.EducationListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/certificates',
        loadComponent: () => import('./features/certificates/pages/certificate-list/certificate-list.component').then(m => m.CertificateListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/languages',
        loadComponent: () => import('./features/languages/pages/language-list/language-list.component').then(m => m.LanguageListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/general-info',
        loadComponent: () => import('./features/general-info/pages/general-info-edit/general-info-edit.component').then(m => m.GeneralInfoEditComponent),
        canActivate: [authGuard]
    },
    { path: '', redirectTo: 'home', pathMatch: 'full' }
];
