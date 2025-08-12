import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ApiDataComponent } from './pages/api-data.component';
import { FormPageComponent } from './pages/form-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'api-data', component: ApiDataComponent, title: 'API Data' },
  { path: 'form', component: FormPageComponent, title: 'Form' },
  { path: '**', redirectTo: '' }
];
