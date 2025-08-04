import { Component, signal } from '@angular/core';
import { LoginForm } from '../login-form/login-form';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [LoginForm],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  payload = signal({ email: '', password: '' });

  update(event: FormGroup) {
    this.payload.set({
      email: event.controls['email'].value,
      password: event.controls['password'].value,
    });
  }
}
