export interface SkillCategory {
  category: string
  items: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Networking',
    items: [
      'Cisco Packet Tracer',
      'Routing',
      'IP addressing',
      'VLAN configuration',
    ],
  },
  {
    category: 'Multimedia',
    items: ['Video editing (school projects)'],
  },
]