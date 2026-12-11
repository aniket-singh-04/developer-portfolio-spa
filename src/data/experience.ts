import type { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'AWS Intern',
    company: 'EWB Courses (EWB Edutech Private Limited)',
    location: 'Remote',
    duration: 'Oct 2026 (1 Month)',
    employmentType: 'AICTE Internship',
    highlights: [
      'Configured custom AWS VPC networking with public and private subnets, Internet Gateway, and route tables.',
      'Provisioned Ubuntu EC2 instances and configured security groups and SSH access controls.',
      'Implemented IAM users, groups, policies, and EC2 roles following least-privilege permissions.',
      'Validated network reachability, SSH connectivity, and completed infrastructure testing and project handover.',
    ],
    techStack: ['AWS VPC', 'EC2', 'IAM', 'Security Groups', 'Route Tables', 'Ubuntu Linux', 'SSH'],
  },
];
