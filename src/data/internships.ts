export interface Internship {
  role: string;
  company: string;
  duration: string;
  location: string;
  highlights: string[];
}

export const internshipsData: Internship[] = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'DSI Technology Solutions',
    duration: 'Jun 2024 - Jul 2024',
    location: 'Trichy, Tamil Nadu',
    highlights: [
      'Developed responsive user interfaces using React, styled with Tailwind CSS, and powered by Node/Express backends.',
      'Implemented secure user authentication modules and session validation parameters.',
      'Constructed MongoDB databases to store transactional and user credential records.',
      'Maintained Git workspaces, collaborating with other intern developers to resolve code merge conflicts.'
    ]
  },
  {
    role: 'Cloud Computing Intern',
    company: 'DSI Technology Solutions',
    duration: 'Jan 2024 - Feb 2024',
    location: 'Trichy, Tamil Nadu',
    highlights: [
      'Configured and maintained AWS EC2 server instances for sample web application hosting.',
      'Engineered serverless applications utilizing AWS Lambda functions connected to API Gateway routes.',
      'Optimized media storage configurations via AWS S3 bucket policies and CDN mappings.',
      'Studied IAM security group frameworks to apply standard least-privilege permission practices.'
    ]
  },
  {
    role: 'Software Engineer Intern (Simple Banking System)',
    company: 'DSI Technology Solutions',
    duration: 'Oct 2023 - Nov 2023',
    location: 'Trichy, Tamil Nadu',
    highlights: [
      'Designed a core banking workflow engine written in Java implementing OOP design principles.',
      'Engineered secure accounts logic handling deposits, withdrawals, and interest processing calculations.',
      'Structured relational MySQL database tables storing account status histories and transaction logs.',
      'Built console-based menu testing structures before integrating a lightweight React user interface.'
    ]
  }
];
