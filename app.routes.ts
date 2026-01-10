import { Routes } from '@angular/router';
//import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Cruise } from './cruise/cruise';

// import { KidsSail } from './kids-sail/kids-sail';

import { Checkin } from './checkin/checkin';

export const routes: Routes = [
   //{ path: 'Home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'login', component: Login },
  { path: 'checkin', component: Checkin },
   //{ path: '', redirectTo: '', pathMatch: 'full' };
  { path: 'cruise', component: Cruise }
];
