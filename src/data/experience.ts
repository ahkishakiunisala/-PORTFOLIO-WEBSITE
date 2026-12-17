export interface ExperienceEntry {
  role: string
  organization?: string
  period: string
  points: string[]
}

export const experiences: ExperienceEntry[] = [
  {
    role: "Community Volunteer: Barangay Outreach and Children's Feeding Program",
    // organization: 'Add the official name here once confirmed',
    period: 'Current, Bukidnon',
    points: [
      'Takes part in barangay outreach visits in Bukidnon.',
      'Takes part in feeding activities for children in the barangays visited.',
    ],
  },
]