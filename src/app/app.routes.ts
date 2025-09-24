import { Routes } from '@angular/router';
import { Contact } from './contact/contact';
import { SignIn } from './sign-in/sign-in';
import { SignUp } from './sign-up/sign-up';

export const routes: Routes = [

    {path:"contact",component:Contact},
    {path:"sign-in",component:SignIn},
    {path:"sign-up",component:SignUp}

];
