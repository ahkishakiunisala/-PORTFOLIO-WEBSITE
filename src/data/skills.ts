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
]