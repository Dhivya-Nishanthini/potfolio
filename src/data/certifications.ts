export interface Certification {
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

export const certificationsData: Certification[] = [
  {
    title: 'Java Programming',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    date: 'Jul - Oct 2024'
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: 'Jan - Apr 2024'
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2023'
  },
  {
    title: 'Java Programming Foundation',
    issuer: 'Infosys Springboard',
    date: 'Aug 2023'
  },
  {
    title: 'AWS Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'May 2024'
  },
  {
    title: 'Internet of Things & Digital Transformation',
    issuer: 'Cisco Networking Academy',
    date: 'Jan 2024'
  }
];
