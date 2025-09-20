import { Routes } from '@angular/router';
import { OfferList } from './components/offer-list/offer-list';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';

export const routes: Routes = [
  { path: '', component: OfferList },
  { path: 'admin', component: AdminDashboard }
];
