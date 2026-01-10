import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  showLoginForm = true;

  openLogin() {
    this.showLoginForm = true;
  }

  openRegister() {
    this.showLoginForm = false;
  }
}
