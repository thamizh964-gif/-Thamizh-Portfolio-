import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {

  skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['C#', 'SQL', 'JavaScript', 'TypeScript (Fundamentals)']
    },
    {
      title: 'Backend Development',
      skills: [
        '.NET 10',
        'ASP.NET Core Web API',
        'RESTful APIs',
        'Entity Framework Core',
        'ADO.NET',
        'LINQ',
        'Stored Procedures',
        'Dependency Injection',
        'JWT Authentication'
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        'HTML5',
        'CSS3',
        'Bootstrap',
        'Angular 21',
        'Angular Material',
        'TypeScript',
        'React.js (Fundamentals)'
      ]
    },
    {
      title: 'Database',
      skills: [
        'Microsoft SQL Server',
        'Database Design',
        'Tables',
        'Primary / Foreign Keys',
        'SQL Queries',
        'Joins',
        'CRUD'
      ]
    },
    {
      title: 'Architecture & Concepts',
      skills: [
        'Layered Architecture',
        'Repository Pattern',
        'Service Layer',
        'DTOs',
        'Separation of Concerns',
        'SOLID (Basics)'
      ]
    },
    {
      title: 'Tools',
      skills: [
        'Visual Studio',
        'Visual Studio Code',
        'SSMS',
        'Git',
        'GitHub',
        'Swagger / OpenAPI',
        'Postman'
      ]
    },
    {
      title: 'Testing & DevOps',
      skills: [
        'xUnit',
        'API Testing',
        'Docker',
        'GitHub Actions',
        'CI/CD Fundamentals'
      ]
    }
  ];

}