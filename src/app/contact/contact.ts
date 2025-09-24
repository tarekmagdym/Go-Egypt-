import { Component } from '@angular/core';
@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  currentYear = new Date().getFullYear();

  handleSubmit(form: any) {
    form.preventDefault(); 
    console.log('Contact form submitted');
  }


}
