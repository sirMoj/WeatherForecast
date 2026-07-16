import { Routes } from '@angular/router';
import { weatherforecastComponent } from './weatherforecast/weatherforecast-layout/weatherforecast.component';

export const routes: Routes = [
  { path: '', component: weatherforecastComponent },
  { path: 'weather', component: weatherforecastComponent },
  { path: '**', redirectTo: 'weather' }
];
