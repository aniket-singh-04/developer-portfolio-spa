import type { Certificate, Education } from '../types';
import ewbCertificatePdf from './EWB_Certificate_Aniket_Singh_EWB-INT-2026-2194.pdf';
import nptelOsCertificatePdf from './Introduction to Operating Systems.pdf';

export const profileEducation: Education[] = [
  {
    id: 1,
    institution: 'IES College of Technology, Bhopal (RGPV)',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering (AI & ML)',
    duration: '2023 – 2027',
    grade: 'CGPA: 8.13 / 10',
    description:
      'Pursuing B.Tech in CSE (AI & ML) with hands-on focus on AWS cloud infrastructure, DevSecOps pipelines, Kubernetes, Infrastructure as Code, and scalable Node.js/TypeScript backend systems.',
  },
  {
    id: 2,
    institution: 'MG Inter College',
    degree: 'Higher Secondary (XII)',
    specialization: 'Science',
    duration: '2021 – 2023',
    grade: 'Percentage: 81.4%',
    description:
      'Completed higher secondary education with a strong focus on mathematics, science, and foundational computer studies.',
  },
];

export const profileCertificates: Certificate[] = [
  {
    id: 1,
    title: 'AWS Internship Completion Certificate (AICTE)',
    issuer: 'EWB Courses (EWB Edutech Pvt. Ltd.)',
    date: '31 Oct 2026',
    credentialId: 'EWB/INT/2026/2194',
    documentUrl: ewbCertificatePdf,
    documentFileName: 'Aniket_Singh_EWB_AWS_Internship_Certificate.pdf',
    category: 'Cloud & DevOps',
  },
  {
    id: 2,
    title: 'Introduction to Operating Systems',
    issuer: 'NPTEL, Indian Institute of Technology Madras',
    date: 'Jul–Sep 2025',
    credentialId: 'NPTEL25CS94S43270075009207445',
    link: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs94/Course/NPTEL25CS94S43270075009207445.pdf',
    documentUrl: nptelOsCertificatePdf,
    documentFileName: 'Aniket_Singh_NPTEL_Operating_Systems_Certificate.pdf',
    category: 'Course',
  },
  {
    id: 3,
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: '3 Dec 2024',
    credentialId: 'fccba479234-1524-468c-af74-56bcd3922d3d',
    link: 'https://www.freecodecamp.org/certification/fccba479234-1524-468c-af74-56bcd3922d3d/responsive-web-design',
    category: 'Web Development',
  },
  {
    id: 4,
    title: 'DSA Hackathon',
    issuer: 'IES University',
    date: '4 Jan 2026',
    credentialId: 'IES S.No - 36',
    link: 'https://drive.google.com/file/d/1NUJjK0PW67JdqNDw11pfsBVyo1SWFoV7/view?usp=drive_link',
    category: 'Programming',
  },
  {
    id: 5,
    title: 'Technovision',
    issuer: 'Madhyanchal Professional University',
    date: '8 May 2026',
    credentialId: 'MPU : SE-25',
    link: 'https://drive.google.com/file/d/1rYWYrXa1NbiKE6DR1LeaI4nAs0bVyy2v/view?usp=drive_link',
    category: 'Innovation',
  },
  {
    id: 6,
    title: 'Ideathon — DSPL & CodeTexa',
    issuer: 'DSPL Technologies & Execution Partner CodeTexa',
    date: '21 May 2026',
    link: 'https://drive.google.com/file/d/1Adu9SL40vE53bkhizZoq5Kk2HbplDJVd/view?usp=drive_link',
    category: 'Innovation',
  },
  {
    id: 7,
    title: 'Ideathon — PIMR Bhopal',
    issuer: 'Prestige Institute of Management and Research, Bhopal',
    date: '21 May 2026',
    link: 'https://drive.google.com/file/d/1JZz5Az0kiZJacrW8diPydnpyouqjKgVP/view?usp=drive_link',
    category: 'Innovation',
  },
];
