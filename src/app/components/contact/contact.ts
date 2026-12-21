import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  email = 'thamizhs964@gmail.com';
  phone = '9003695279';
  location = 'Villupuram, Tamil Nadu';
}