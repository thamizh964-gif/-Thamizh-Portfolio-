
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Skill {
  name: string;
  icon: string;
  level: number | null;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {

  private isBrowser: boolean;

  // Admin access
  isAdmin = false;

  showForm = false;
  editingIndex: number | null = null;
  editingCategory = '';

  formSkill = {
    name: '',
    category: '',
    level: null as number | null,
    icon: ''
  };

  skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C#', icon: 'devicon-csharp-plain colored', level: 85 },
        { name: 'SQL', icon: 'devicon-azuresqldatabase-plain colored', level: 80 },
        { name: 'JavaScript', icon: 'devicon-javascript-plain colored', level: null },
        { name: 'TypeScript', icon: 'devicon-typescript-plain colored', level: 70 }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: '.NET 10', icon: 'devicon-dotnetcore-plain colored', level: 85 },
        { name: 'ASP.NET Core Web API', icon: 'devicon-dotnetcore-plain colored', level: 85 },
        { name: 'RESTful APIs', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'Entity Framework Core', icon: 'devicon-dotnetcore-plain colored', level: 75 },
        { name: 'ASP.NET Core ', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'LINQ', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'Stored Procedures', icon: 'devicon-azuresqldatabase-plain colored', level: null },
        { name: 'Dependency Injection', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'JWT Authentication', icon: 'devicon-dotnetcore-plain colored', level: null }
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML5', icon: 'devicon-html5-plain colored', level: 80 },
        { name: 'CSS3', icon: 'devicon-css3-plain colored', level: 80 },
        { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored', level: null },
        { name: 'Angular 21', icon: 'devicon-angular-plain colored', level: 75 },
        { name: 'Angular Material', icon: 'devicon-angular-plain colored', level: null },
        { name: 'TypeScript', icon: 'devicon-typescript-plain colored', level: 70 },
        { name: 'React.js', icon: 'devicon-react-original colored', level: null }
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'Microsoft SQL Server', icon: 'devicon-microsoftsqlserver-plain colored', level: 80 },
        { name: 'Database Design', icon: 'devicon-azuresqldatabase-plain colored', level: null },
        { name: 'Tables', icon: 'devicon-azuresqldatabase-plain colored', level: null },
        { name: 'Primary / Foreign Keys', icon: 'devicon-azuresqldatabase-plain colored', level: null },
        { name: 'SQL Queries', icon: 'devicon-azuresqldatabase-plain colored', level: null },
        { name: 'Joins', icon: 'devicon-azuresqldatabase-plain colored', level: null },
        { name: 'CRUD', icon: 'devicon-azuresqldatabase-plain colored', level: null }
      ]
    },
    {
      title: 'Architecture & Concepts',
      skills: [
        { name: 'Layered Architecture', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'Repository Pattern', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'Service Layer', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'DTOs', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'Separation of Concerns', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'SOLID', icon: 'devicon-dotnetcore-plain colored', level: null }
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Visual Studio', icon: 'devicon-visualstudio-plain colored', level: null },
        { name: 'Visual Studio Code', icon: 'devicon-vscode-plain colored', level: null },
        { name: 'SSMS', icon: 'devicon-microsoftsqlserver-plain colored', level: null },
        { name: 'Git', icon: 'devicon-git-plain colored', level: null },
        { name: 'GitHub', icon: 'devicon-github-original', level: 70 },
        { name: 'Swagger / OpenAPI', icon: 'devicon-swagger-plain colored', level: null },
        { name: 'Postman', icon: 'devicon-postman-plain colored', level: null }
      ]
    },
    {
      title: 'Testing & DevOps',
      skills: [
        { name: 'xUnit', icon: 'devicon-dotnetcore-plain colored', level: null },
        { name: 'API Testing', icon: 'devicon-postman-plain colored', level: null },
        { name: 'Docker', icon: 'devicon-docker-plain colored', level: null },
        { name: 'GitHub Actions', icon: 'devicon-github-original', level: null },
        { name: 'CI/CD Fundamentals', icon: 'devicon-github-original', level: null }
      ]
    }
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      this.loadSkills();
    }
  }

  openForm() {
    if (!this.isAdmin) return;

    this.resetForm();
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.resetForm();
  }

  resetForm() {
    this.formSkill = {
      name: '',
      category: '',
      level: null,
      icon: ''
    };

    this.editingIndex = null;
    this.editingCategory = '';
  }

  editSkill(category: SkillCategory, index: number) {
    if (!this.isAdmin) return;

    const skill = category.skills[index];

    this.formSkill = {
      name: skill.name,
      category: category.title,
      level: skill.level,
      icon: skill.icon
    };

    this.editingIndex = index;
    this.editingCategory = category.title;
    this.showForm = true;
  }

  saveSkill() {
    if (!this.isAdmin) return;

    const name = this.formSkill.name.trim();

    if (!name || !this.formSkill.category) {
      alert('Please enter skill name and select category.');
      return;
    }

    if (
      this.formSkill.level !== null &&
      (this.formSkill.level < 0 || this.formSkill.level > 100)
    ) {
      alert('Percentage must be between 0 and 100.');
      return;
    }

    const newSkill: Skill = {
      name,
      icon: this.formSkill.icon.trim(),
      level: this.formSkill.level
    };

    if (this.editingIndex !== null) {
      const oldCategory = this.skillCategories.find(
        c => c.title === this.editingCategory
      );

      oldCategory?.skills.splice(this.editingIndex, 1);
    }

    const targetCategory = this.skillCategories.find(
      c => c.title === this.formSkill.category
    );

    if (targetCategory) {
      targetCategory.skills.push(newSkill);
    }

    this.saveToStorage();
    this.closeForm();
  }

  deleteSkill(category: SkillCategory, index: number) {
    if (!this.isAdmin) return;

    if (confirm(`Delete ${category.skills[index].name}?`)) {
      category.skills.splice(index, 1);
      this.saveToStorage();
    }
  }

  saveToStorage() {
    if (this.isBrowser) {
      localStorage.setItem(
        'portfolioSkills',
        JSON.stringify(this.skillCategories)
      );
    }
  }

  loadSkills() {
    const savedSkills = localStorage.getItem('portfolioSkills');

    if (savedSkills) {
      try {
        this.skillCategories = JSON.parse(savedSkills);
      } catch {
        localStorage.removeItem('portfolioSkills');
      }
    }
  }
}
