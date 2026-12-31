
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  name = 'EMNA BEN ALI';

  profession = 'Software Engineering Graduate | Industrial Automation Student';

  subtitle =
    'Combining software engineering knowledge with developing skills in industrial automation.';

  // Replace this placeholder with your professional email address.
  email = 'your.email@example.com';

  location = 'Tunisia';

  currentYear = new Date().getFullYear();


  // NAVIGATION

  menuItems = [
    { label: 'Home', link: '#home' },
    { label: 'About', link: '#about' },
    { label: 'Education', link: '#education' },
    { label: 'Experience', link: '#experience' },
    { label: 'Skills', link: '#skills' },
    { label: 'Projects', link: '#projects' },
    { label: 'Languages', link: '#languages' },
    { label: 'Contact', link: '#contact' }
  ];


  // EDUCATION

  education = [
    {
      date: '2024',
      degree: 'Licence in Software Engineering and Information Systems',
      institution: 'Higher Education',
      description:
        'Academic training in software engineering, programming, databases, web technologies and information systems.'
    },
    {
      date: 'Currently studying',
      degree: 'BTS — Industrial Automation and Industrial Computing',
      institution: 'Technical and Vocational Training',
      description:
        'Technical training in industrial automation, PLC systems, industrial electricity, sensors and control systems.'
    }
  ];


  // PROFESSIONAL EXPERIENCE

  experience = [
    {
      position: 'Digital Marketing',
      company: 'BS-Gros',
      type: 'Professional Experience',
      description:
        'Professional experience in digital marketing, digital communication and business activities.',
      skills: [
        'Digital Marketing',
        'Communication',
        'Business'
      ]
    }
  ];


  // INDUSTRIAL AUTOMATION SKILLS

  skills = [
    {
      number: '01',
      name: 'PLC Programming',
      level: 'Currently Learning',
      icon: '⚙',
      description: 'Programmable Logic Controllers and industrial control.'
    },
    {
      number: '02',
      name: 'GRAFCET',
      level: 'Currently Learning',
      icon: '🔄',
      description: 'Sequential control systems and automation sequences.'
    },
    {
      number: '03',
      name: 'Industrial Electricity',
      level: 'Currently Learning',
      icon: '⚡',
      description: 'Electrical circuits, components and control systems.'
    },
    {
      number: '04',
      name: 'Pneumatics',
      level: 'Currently Learning',
      icon: '💨',
      description: 'Pneumatic components and industrial systems.'
    },
    {
      number: '05',
      name: 'Hydraulics',
      level: 'Currently Learning',
      icon: '🔧',
      description: 'Hydraulic components and operating principles.'
    },
    {
      number: '06',
      name: 'HMI / SCADA',
      level: 'Currently Learning',
      icon: '🖥',
      description: 'Human-machine interfaces and industrial supervision.'
    }
  ];


  // IT & SOFTWARE ENGINEERING SKILLS

  itSkills = [
    {
      number: '01',
      name: 'Frontend Development',
      level: 'Practical Experience',
      icon: '💻',
      description: 'HTML, CSS, TypeScript and Angular.'
    },
    {
      number: '02',
      name: 'Backend Development',
      level: 'Developing Knowledge',
      icon: '⚡',
      description: 'Node.js, Express and REST APIs.'
    },
    {
      number: '03',
      name: 'Database Management',
      level: 'Academic Foundation',
      icon: '🗄️',
      description: 'MySQL, database design and SQL.'
    },
    {
      number: '04',
      name: 'Programming',
      level: 'Academic Foundation',
      icon: '⌨️',
      description: 'Programming logic and C fundamentals.'
    },
    {
      number: '05',
      name: 'Software Engineering',
      level: 'Academic Foundation',
      icon: '📐',
      description: 'Software development and information systems.'
    },
    {
      number: '06',
      name: 'Web Integration',
      level: 'Practical Experience',
      icon: '🌐',
      description: 'Connecting frontend applications with backend services.'
    }
  ];


  // PROJECTS AND TECHNICAL CONCEPTS

  projects = [
    {
      number: '01',
      name: 'SMART DRAIN',
      category: 'Industrial Automation Concept',
      description:
        'A smart monitoring concept designed to detect drain blockage and monitor water levels to help prevent overflow.',
      status: 'Concept',
      icon: '🌊',
      tags: [
        'Sensors',
        'Water Level Monitoring',
        'Automation'
      ]
    },
    {
      number: '02',
      name: 'Automated Conveyor',
      category: 'Industrial Automation Concept',
      description:
        'An industrial conveyor automation concept using sensors, motors and PLC control logic.',
      status: 'Planned',
      icon: '🏭',
      tags: [
        'PLC',
        'Motors',
        'Sensors'
      ]
    },
    {
      number: '03',
      name: 'Tank Level Control',
      category: 'Industrial Automation Concept',
      description:
        'A liquid tank monitoring and control concept using level sensors and automated pump control.',
      status: 'Planned',
      icon: '💧',
      tags: [
        'Level Sensors',
        'Pump',
        'Control'
      ]
    }
  ];


  // LANGUAGES

  languages = [
    {
      code: 'AR',
      name: 'Arabic',
      description: 'Native language',
      level: 'Native'
    },
    {
      code: 'FR',
      name: 'French',
      description: 'Basic understanding, limited speaking',
      level: 'Basic'
    },
    {
      code: 'EN',
      name: 'English',
      description: 'Beginner — basic writing, limited comprehension and speaking',
      level: 'Beginner'
    }
  ];


  // CONTACT EMAIL

  sendEmail(): void {
    window.location.href =
      `mailto:${this.email}?subject=Portfolio Contact`;
  }


  // PAGE NAVIGATION

  scrollToSection(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  }

}
