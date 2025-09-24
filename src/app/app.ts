import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav';
import { Footer } from './footer/footer';
import { Contact } from './contact/contact';
import { SignIn } from './sign-in/sign-in';
import { SignUp } from './sign-up/sign-up';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Nav,Footer,Contact,SignIn,SignUp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DEPI');
}
