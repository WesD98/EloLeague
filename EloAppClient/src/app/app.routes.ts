import { Routes } from '@angular/router';
import { LeagueDashboardComponent } from './leagues/league-dashboard/league-dashboard.component';

export const routes: Routes = [
  { path: 'league-dashboard', component: LeagueDashboardComponent },
  { path: '', redirectTo: '/league-dashboard', pathMatch: 'full' },
  // { path: '**', component: PageNotFoundComponent },  // Wildcard route for a 404 page
];
