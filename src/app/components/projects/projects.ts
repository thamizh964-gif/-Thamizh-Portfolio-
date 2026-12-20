import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

  projects = [
    {
      title: 'Invoice Management System (IMS)',
      category: 'Academic Project / Practical Training',

      description:
        'Developed an enterprise-style system for master data management and transaction processing using layered architecture, REST APIs and a modern frontend.',

      technologies: [
        'C#',
        '.NET 10',
        'ASP.NET Core Web API',
        'SQL Server',
        'Entity Framework Core',
        'Angular 21',
        'TypeScript',
        'HTML',
        'CSS',
        'Git',
        'GitHub'
      ],

      features: [
        'Developed CRUD API endpoints.',
        'Implemented Category, Customer, Vendor and User management.',
        'Designed SQL tables and stored procedures.',
        'Applied Repository and Service Layer patterns.',
        'Integrated Angular frontend with backend REST APIs.',
        'Tested API endpoints using Swagger.'
      ]
    }
  ];

}