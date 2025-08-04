import { Component, signal } from '@angular/core';
import { SignupForm } from '../signup-form/signup-form';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [SignupForm],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  payload = signal({ username: '', email: '', password: '' });

  update(event: FormGroup) {
    this.payload.set({
      username: event.controls['username'].value,
      email: event.controls['email'].value,
      password: event.controls['password'].value,
    });
  }
}
