import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  name = 'Thamizh Selvan';

  role = '.NET Full Stack Developer';

  description = `I'm an aspiring Software Developer passionate about
  building modern web applications using C#, .NET, Angular and SQL Server.
  I enjoy learning new technologies and developing real-world projects.`;
}