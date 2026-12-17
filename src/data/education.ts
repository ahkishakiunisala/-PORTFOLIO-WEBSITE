export interface Training {
  title: string
  date: string
  details: string
}
export interface PreviousSchool {
  level: string
  name: string
  location: string
  period: string
}

export const previousSchools: PreviousSchool[] = [
  {
     level: 'Primary',
    name: 'Alae Central Elementary School',
    location: 'Alae, Manolo Fortich, Bukidnon',
    period: '2011 – 2016',
  },
  {
     level: 'Secondary',
    name: 'Alae National Highschool',
    location: 'Alae, Manolo Fortich, Bukidnon',
    period: '2017 – 2021',
  },
]
export const school = {
  name: 'Northern Bukidnon State College',
  program: 'Bachelor of Science in Information Technology',
  status: '4th-year student, currently studying',
  period: '2023 – 2027',
  graduation: 'Expected graduation: 2027',
  subjects: ['Database', 'Networking'],
}

export const trainings: Training[] = [
  {
    title: 'Smart Tech Revolution: IoT, AI and Multimedia',
    date: 'August 22, 2026',
    details: 'Online webinar via Google Meet. Certificate of Participation.',
  },
  {
    title: 'Secure Web Development Building Application',
    date: 'August 23, 2026',
    details: 'Online webinar via Google Meet. Certificate of Participation.',
  },
  {
    title: 'Basic Life Support and Standard First Aid',
    date: 'September 8–9, 2026',
    details:
      'LDRRM Conference, Manolo Fortich, Bukidnon. Certificate of Participation.',
  },
  {
    title: 'DEVCON (BICT) 2026',
    date: 'September 24–25, 2026',
    details: 'School event attended.',
  },
  {
    title: 'Administrative Operations Through Artificial Intelligence',
    date: 'November 23, 2026',
    details: 'Online webinar via Google Meet. Certificate of Participation.',
  },
  {
    title: 'Free Leadership Course',
    date: 'November 25, 2026',
    details: 'Online course by Simplilearn SkillUP. Certificate of Completion.',
  },
]