import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education {

  educationDetails = [
    {
      qualification: 'MCA',
      fullName: 'Master of Computer Applications',
      institution: 'Bharathidasan University',
      year: 'Currently Pursuing',
      result: ''
    },
    {
      qualification: 'B.Sc Mathematics',
      fullName: 'Bachelor of Science in Mathematics',
      institution: 'Jamal Mohamed College, Bharathidasan University',
      year: '2026',
      result: 'CGPA: 6.01 (57%)'
    },
    {
      qualification: '12th',
      fullName: 'Higher Secondary Certificate (HSC)',
      institution: 'Sri Sarada Vidyalaya Matric Higher Secondary School',
      year: '2023',
      result: '83.6%'
    },
    {
      qualification: '10th',
      fullName: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Sri Sarada Vidyalaya Matric Higher Secondary School',
      year: '2021',
      result: 'Pass'
    }
  ];

}