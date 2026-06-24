import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LOGIN_ROLES, LoginRole } from './login-roles';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('swr-ui');
  protected readonly roles: LoginRole[] = LOGIN_ROLES;
}
