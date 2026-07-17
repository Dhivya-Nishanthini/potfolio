export interface Skill {
  name: string;
  category: 'Design' | 'Frontend' | 'Backend' | 'Tools & Methods';
  level: number; // Percentage for visualization if needed
}

export const skillsData: Skill[] = [
  // UI/UX Design
  { name: 'Figma', category: 'Design', level: 90 },
  { name: 'Adobe XD', category: 'Design', level: 85 },
  { name: 'Canva', category: 'Design', level: 95 },
  
  // Frontend
  { name: 'HTML5', category: 'Frontend', level: 95 },
  { name: 'CSS3', category: 'Frontend', level: 90 },
  { name: 'JavaScript', category: 'Frontend', level: 90 },
  { name: 'React', category: 'Frontend', level: 88 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 92 },
  { name: 'Bootstrap', category: 'Frontend', level: 85 },
  
  // Backend & Databases
  { name: 'Java', category: 'Backend', level: 80 },
  { name: 'Python', category: 'Backend', level: 85 },
  { name: 'MongoDB', category: 'Backend', level: 75 },
  { name: 'MySQL', category: 'Backend', level: 80 },
  { name: 'AWS Cloud', category: 'Backend', level: 70 },
  
  // Tools & Others
  { name: 'Git', category: 'Tools & Methods', level: 85 },
  { name: 'GitHub', category: 'Tools & Methods', level: 90 },
  { name: 'Machine Learning', category: 'Tools & Methods', level: 75 },
  { name: 'Object-Oriented Programming', category: 'Tools & Methods', level: 85 },
];
