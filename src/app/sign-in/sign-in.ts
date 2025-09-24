import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SignUp } from '../sign-up/sign-up';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  imports: [RouterLink,SignUp],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css'
})
export class SignIn {

  handleSubmit(event: Event) {
    event.preventDefault();
    console.log('Signin form submitted');
  }
}
