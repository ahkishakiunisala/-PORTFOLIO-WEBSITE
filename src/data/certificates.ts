export interface Certificate {
  file: string
  title: string
  issuer: string
  type: string
  date: string
}

export const certificates: Certificate[] = [
  {
    file: 'smart-tech-revolution.jpg',
    title: 'Smart Tech Revolution: IoT, AI and Multimedia',
    issuer: 'Ethel Programming Computer Programming Services',
    type: 'Certificate of Participation',
    date: 'August 22, 2026',
  },
  {
    file: 'secure-web-development.jpg',
    title: 'Secure Web Development Building Application',
    issuer: 'Ethel Programming Computer Programming Services',
    type: 'Certificate of Participation',
    date: 'August 23, 2026',
  },
  {
    file: 'bls-first-aid.jpg',
    title: 'Basic Life Support and Standard First Aid',
    issuer: 'Municipality of Manolo Fortich, Bukidnon (LDRRM)',
    type: 'Certificate of Participation',
    date: 'September 8–9, 2026',
  },
  {
    file: 'admin-operations-ai.jpg',
    title: 'Administrative Operations Through Artificial Intelligence',
    issuer: 'Ethel Programming Computer Programming Services',
    type: 'Certificate of Participation',
    date: 'November 23, 2026',
  },
  {
    file: 'leadership-course.jpg',
    title: 'Free Leadership Course',
    issuer: 'Simplilearn SkillUP',
    type: 'Certificate of Completion',
    date: 'November 25, 2026',
  },
]