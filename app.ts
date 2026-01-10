import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'; // 👈 add RouterLinkActive
import { Event } from './event/event';
import { Login } from './login/login';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Cruise } from './cruise/cruise';
import { Checkin } from './checkin/checkin';
//import { Home } from './home/home';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,     // for <router-outlet>
    RouterLink,       // for routerLink
    RouterLinkActive, // for routerLinkActive + routerLinkActiveOptions
    Login,
    Event,
    Contact
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  colour: string = 'blue';
  items = ['Home', 'About', 'Contact Us', 'Login'];
  currentYear: number = new Date().getFullYear();

  handlecol(val: string) {
    this.colour = val;
  }
}
