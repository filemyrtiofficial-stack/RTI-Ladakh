/**
 * Ladakh Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface LadakhDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Ladakh)
export type DepartmentSection = LadakhDepartmentSection;

export const jammuAndKashmirDepartments: LadakhDepartmentSection[] = [
  {
    category: 'RTI Ladakh General Administration & Home Affairs',
    items: [
      'RTI Ladakh General Administration Department',
      'RTI Ladakh Home Department',
      'RTI Ladakh Police Department',
      'RTI Ladakh Law, Justice & Parliamentary Affairs Department',
      'RTI Ladakh Disaster Management, Relief, Rehabilitation & Reconstruction Department',
      'RTI Ladakh Election Department',
    ],
  },
  {
    category: 'RTI Ladakh Finance, Planning & Revenue',
    items: [
      'RTI Ladakh Finance Department',
      'RTI Ladakh Planning & Development Department',
      'RTI Ladakh Revenue Department',
      'RTI Ladakh Excise & Taxation Department',
      'RTI Ladakh Registration & Stamps Department',
      'RTI Ladakh Treasuries & Accounts Department',
    ],
  },
  {
    category: 'RTI Ladakh Education & Skill Development',
    items: [
      'RTI Ladakh School Education Department',
      'RTI Ladakh Higher Education Department',
      'RTI Ladakh Technical Education Department',
      'RTI Ladakh Skill Development Department',
      'RTI Ladakh Youth Services & Sports Department',
      'RTI Ladakh Science & Technology Department',
    ],
  },
  {
    category: 'RTI Ladakh Health & Medical Services',
    items: [
      'RTI Ladakh Health & Medical Education Department',
      'RTI Ladakh AYUSH Department',
      'RTI Ladakh Food, Civil Supplies & Consumer Affairs Department',
    ],
  },
  {
    category: 'RTI Ladakh Infrastructure & Development',
    items: [
      'RTI Ladakh Public Works (R&B) Department',
      'RTI Ladakh Housing & Urban Development Department',
      'RTI Ladakh Transport Department',
      'RTI Ladakh Power Development Department',
      'RTI Ladakh Jal Shakti Department',
      'RTI Ladakh Rural Development Department',
      'RTI Ladakh Panchayati Raj Department',
    ],
  },
  {
    category: 'RTI Ladakh Agriculture & Rural Economy',
    items: [
      'RTI Ladakh Agriculture Production & Farmer Welfare Department',
      'RTI Ladakh Horticulture Department',
      'RTI Ladakh Animal Husbandry Department',
      'RTI Ladakh Cooperative Department',
      'RTI Ladakh Fisheries Department',
    ],
  },
  {
    category: 'RTI Ladakh Industries, Commerce & Tourism',
    items: [
      'RTI Ladakh Industries & Commerce Department',
      'RTI Ladakh Tourism Department',
      'RTI Ladakh Geology & Mining Department',
    ],
  },
  {
    category: 'RTI Ladakh Environment & Forest',
    items: [
      'RTI Ladakh Forest, Ecology & Environment Department',
      'RTI Ladakh Wildlife Protection Department',
    ],
  },
  {
    category: 'RTI Ladakh Social Welfare & Employment',
    items: [
      'RTI Ladakh Social Welfare Department',
      'RTI Ladakh Labour & Employment Department',
      'RTI Ladakh Information Technology Department',
      'RTI Ladakh Information & Public Relations Department',
    ],
  },
  {
    category: 'RTI Ladakh Culture & Heritage',
    items: [
      'RTI Ladakh Culture Department',
      'RTI Ladakh Archives & Museums Department',
    ],
  },
];

// Export for Rajasthan (using Jammu and Kashmir structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

