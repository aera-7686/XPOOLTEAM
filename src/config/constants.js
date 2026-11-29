// ==============================================================================
// XPOOL TECHNOLOGY PVT. LTD. - SYSTEM CONSTANTS & DEFAULT SEED DATA
// ==============================================================================

export const XPOOL_BRAND = {
  primary: '#FFC400',       // Golden Yellow
  primaryHover: '#E5B000',
  primaryLight: '#FFF8E1',
  secondary: '#111111',     // Deep Black
  background: '#FFFFFF',
  cardBg: '#FFFFFF',
  border: '#E5E7EB',
  accent: '#F59E0B',
};

export const ROLE_CATEGORIES = [
  'Founder',
  'Board',
  'Executive Leadership',
  'C-Suite',
  'Department Head',
  'Team Lead',
  'Senior Executive',
  'Junior Executive',
  'Intern / Trainee',
];

export const CATEGORY_COLORS = {
  'Founder': { bg: 'bg-amber-500', text: 'text-white', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
  'Board': { bg: 'bg-purple-600', text: 'text-white', badge: 'bg-purple-100 text-purple-900 border-purple-300' },
  'Executive Leadership': { bg: 'bg-blue-600', text: 'text-white', badge: 'bg-blue-100 text-blue-900 border-blue-300' },
  'C-Suite': { bg: 'bg-indigo-600', text: 'text-white', badge: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
  'Department Head': { bg: 'bg-emerald-600', text: 'text-white', badge: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  'Team Lead': { bg: 'bg-cyan-600', text: 'text-white', badge: 'bg-cyan-100 text-cyan-900 border-cyan-300' },
  'Senior Executive': { bg: 'bg-sky-600', text: 'text-white', badge: 'bg-sky-100 text-sky-900 border-sky-300' },
  'Junior Executive': { bg: 'bg-slate-600', text: 'text-white', badge: 'bg-slate-100 text-slate-800 border-slate-300' },
  'Intern / Trainee': { bg: 'bg-gray-500', text: 'text-white', badge: 'bg-gray-100 text-gray-800 border-gray-300' },
};

export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Intern', 'Advisor'];
export const POSITION_STATUSES = ['Active', 'Inactive', 'Draft'];
export const EMPLOYEE_STATUSES = ['Active', 'On-Leave', 'Probation', 'Terminated', 'Resigned'];

// 8 Core Departments with valid UUIDs
export const DEFAULT_DEPARTMENTS = [
  {
    id: '10000000-0000-0000-0000-000000000001',
    name: 'Technology & Engineering',
    code: 'TECH',
    color: '#3B82F6',
    description: 'Software development, app engineering, cloud infrastructure and UI/UX design for Xpool platform.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000002',
    name: 'Marketing & Growth',
    code: 'MKTG',
    color: '#EC4899',
    description: 'Brand presence, user acquisition, performance marketing, content and community engagement.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000003',
    name: 'Operations',
    code: 'OPS',
    color: '#10B981',
    description: 'Driver onboarding, ride dispatching, ground fulfillment and city mobility operations.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000004',
    name: 'Human Resources',
    code: 'HR',
    color: '#8B5CF6',
    description: 'Talent recruitment, employee relations, company culture, compensation and organizational development.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000005',
    name: 'Finance & Accounts',
    code: 'FIN',
    color: '#F59E0B',
    description: 'Financial planning, accounting, treasury, payroll, driver settlement and tax compliance.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000006',
    name: 'Business Development',
    code: 'BIZDEV',
    color: '#06B6D4',
    description: 'B2B partnerships, corporate ride-sharing contracts, university tie-ups and commercial expansion.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000007',
    name: 'Legal & Compliance',
    code: 'LEGAL',
    color: '#64748B',
    description: 'Regulatory compliance, motor vehicle acts, rider safety policies, contracts and governance.',
    status: 'Active',
  },
  {
    id: '10000000-0000-0000-0000-000000000008',
    name: 'Customer Support',
    code: 'SUPPORT',
    color: '#F97316',
    description: '24/7 rider and driver assistance, issue resolution, safety response and customer experience.',
    status: 'Active',
  },
];

// Seed Employees with valid UUIDs
export const DEFAULT_EMPLOYEES = [
  {
    id: '20000000-0000-0000-0000-000000000001',
    employee_code: 'XP-1001',
    full_name: 'Arulprakash S.',
    email: 'arulprakash@xpool.in',
    phone: '+91 98765 43210',
    profile_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-01-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000002',
    employee_code: 'XP-1002',
    full_name: 'Rajesh Subramanian',
    email: 'rajesh.s@xpool.in',
    phone: '+91 98765 43211',
    profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-02-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000003',
    employee_code: 'XP-1003',
    full_name: 'Priya Narayanan',
    email: 'priya.n@xpool.in',
    phone: '+91 98765 43212',
    profile_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Advisor',
    employment_status: 'Active',
    joined_at: '2023-03-10',
  },
  {
    id: '20000000-0000-0000-0000-000000000004',
    employee_code: 'XP-1004',
    full_name: 'Vikramaditya Rao',
    email: 'vikram.rao@xpool.in',
    phone: '+91 98765 43213',
    profile_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-04-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000005',
    employee_code: 'XP-1005',
    full_name: 'Ananya Sharma',
    email: 'ananya.s@xpool.in',
    phone: '+91 98765 43214',
    profile_image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-05-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000006',
    employee_code: 'XP-1006',
    full_name: 'Karthik Raman',
    email: 'karthik.r@xpool.in',
    phone: '+91 98765 43215',
    profile_image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-06-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000007',
    employee_code: 'XP-1007',
    full_name: 'Deepa Krishnan',
    email: 'deepa.k@xpool.in',
    phone: '+91 98765 43216',
    profile_image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-06-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000008',
    employee_code: 'XP-1008',
    full_name: 'Gautam Menon',
    email: 'gautam.m@xpool.in',
    phone: '+91 98765 43217',
    profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-07-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000009',
    employee_code: 'XP-1009',
    full_name: 'Meera Venkat',
    email: 'meera.v@xpool.in',
    phone: '+91 98765 43218',
    profile_image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-07-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000010',
    employee_code: 'XP-1010',
    full_name: 'Suresh Kumar',
    email: 'suresh.k@xpool.in',
    phone: '+91 98765 43219',
    profile_image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-08-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000011',
    employee_code: 'XP-1011',
    full_name: 'Rohit Verma',
    email: 'rohit.v@xpool.in',
    phone: '+91 98765 43220',
    profile_image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-08-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000012',
    employee_code: 'XP-1012',
    full_name: 'Aishwarya Rajesh',
    email: 'aishwarya.r@xpool.in',
    phone: '+91 98765 43221',
    profile_image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-09-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000013',
    employee_code: 'XP-1013',
    full_name: 'Naveen Prakash',
    email: 'naveen.p@xpool.in',
    phone: '+91 98765 43222',
    profile_image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-09-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000014',
    employee_code: 'XP-1014',
    full_name: 'Sneha Patel',
    email: 'sneha.p@xpool.in',
    phone: '+91 98765 43223',
    profile_image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-10-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000015',
    employee_code: 'XP-1015',
    full_name: 'Harish Chandra',
    email: 'harish.c@xpool.in',
    phone: '+91 98765 43224',
    profile_image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-10-15',
  },
  {
    id: '20000000-0000-0000-0000-000000000016',
    employee_code: 'XP-1016',
    full_name: 'Kavitha Sundaram',
    email: 'kavitha.s@xpool.in',
    phone: '+91 98765 43225',
    profile_image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-11-01',
  },
  {
    id: '20000000-0000-0000-0000-000000000017',
    employee_code: 'XP-1017',
    full_name: 'Manoj Bajpai',
    email: 'manoj.b@xpool.in',
    phone: '+91 98765 43226',
    profile_image: 'https://images.unsplash.com/photo-1528892952291-009c663ce843?w=150&auto=format&fit=crop&q=80',
    employment_type: 'Full-time',
    employment_status: 'Active',
    joined_at: '2023-11-15',
  },
];

// Complete Hierarchical Default Roles Structure with exact 12 XPOOL roles
export const DEFAULT_ROLES = [
  {
    "id": "e0b04796-b21f-4a52-b06a-08f02f8d62a8",
    "title": "FOUNDER",
    "department_id": null,
    "category": "Founder",
    "parent_role_id": null,
    "parent_role_ids": [],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 1,
    "position_x": 950,
    "position_y": 0,
    "metadata": {
      "parent_role_ids": []
    }
  },
  {
    "id": "f3e1237d-94d5-4f1b-b0b7-4f893f31d23f",
    "title": "PERSONAL ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "e0b04796-b21f-4a52-b06a-08f02f8d62a8",
    "parent_role_ids": [
      "e0b04796-b21f-4a52-b06a-08f02f8d62a8"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 4,
    "position_x": 950,
    "position_y": 310,
    "metadata": {
      "parent_role_ids": [
        "e0b04796-b21f-4a52-b06a-08f02f8d62a8"
      ]
    }
  },
  {
    "id": "fa00ca04-831d-4afd-a63a-c8267d197704",
    "title": "CO FOUNDER'S",
    "department_id": null,
    "category": "Founder",
    "parent_role_id": "e0b04796-b21f-4a52-b06a-08f02f8d62a8",
    "parent_role_ids": [
      "e0b04796-b21f-4a52-b06a-08f02f8d62a8"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 2,
    "position_x": 1115,
    "position_y": 155,
    "metadata": {
      "parent_role_ids": [
        "e0b04796-b21f-4a52-b06a-08f02f8d62a8"
      ]
    }
  },
  {
    "id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
    "title": "MANAGING DIRECTOR",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "06883e10-cd24-4597-854e-7e7445e48048",
    "parent_role_ids": [
      "06883e10-cd24-4597-854e-7e7445e48048",
      "fa00ca04-831d-4afd-a63a-c8267d197704",
      "f3e1237d-94d5-4f1b-b0b7-4f893f31d23f"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 5,
    "position_x": 950,
    "position_y": 465,
    "metadata": {
      "parent_role_ids": [
        "06883e10-cd24-4597-854e-7e7445e48048",
        "fa00ca04-831d-4afd-a63a-c8267d197704",
        "f3e1237d-94d5-4f1b-b0b7-4f893f31d23f"
      ]
    }
  },
  {
    "id": "88888888-8888-4888-8888-888888888888",
    "title": "LEGAL TEAM",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "06883e10-cd24-4597-854e-7e7445e48048",
    "parent_role_ids": [
      "06883e10-cd24-4597-854e-7e7445e48048"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 13,
    "position_x": 1300,
    "position_y": 465,
    "metadata": {
      "parent_role_ids": [
        "06883e10-cd24-4597-854e-7e7445e48048"
      ]
    }
  },
  {
    "id": "99999999-9999-4999-8999-999999999999",
    "title": "TECHNOLOGY AND ENGINEERING",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "parent_role_ids": [
      "66666666-6666-4666-8666-666666666666"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 14,
    "position_x": -1138,
    "position_y": 1255,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666"
      ]
    }
  },
  {
    "id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    "title": "MARKETING",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "parent_role_ids": [
      "66666666-6666-4666-8666-666666666666",
      "77777777-7777-4777-8777-777777777777"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 16,
    "position_x": -70,
    "position_y": 1972,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666",
        "77777777-7777-4777-8777-777777777777"
      ]
    }
  },
  {
    "id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "title": "HR",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "parent_role_ids": [
      "66666666-6666-4666-8666-666666666666",
      "77777777-7777-4777-8777-777777777777"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 17,
    "position_x": 620,
    "position_y": 1395,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666",
        "77777777-7777-4777-8777-777777777777"
      ]
    }
  },
  {
    "id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    "title": "CUSTOMER SUPPORT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "parent_role_ids": [
      "66666666-6666-4666-8666-666666666666",
      "77777777-7777-4777-8777-777777777777"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 18,
    "position_x": 1095,
    "position_y": 1395,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666",
        "77777777-7777-4777-8777-777777777777"
      ]
    }
  },
  {
    "id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    "title": "FINANCE & ACCOUNTS",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
    "parent_role_ids": [
      "d23b3e45-803c-4b41-9895-19b98ba0741f",
      "77777777-7777-4777-8777-777777777777"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 19,
    "position_x": 1405,
    "position_y": 1395,
    "metadata": {
      "parent_role_ids": [
        "d23b3e45-803c-4b41-9895-19b98ba0741f",
        "77777777-7777-4777-8777-777777777777"
      ]
    }
  },
  {
    "id": "06883e10-cd24-4597-854e-7e7445e48048",
    "title": "PERSONAL ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "fa00ca04-831d-4afd-a63a-c8267d197704",
    "parent_role_ids": [
      "fa00ca04-831d-4afd-a63a-c8267d197704"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 3,
    "position_x": 1280,
    "position_y": 310,
    "metadata": {
      "parent_role_ids": [
        "fa00ca04-831d-4afd-a63a-c8267d197704"
      ]
    }
  },
  {
    "id": "11111111-1111-4111-8111-111111111111",
    "title": "DIRECTOR 1",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
    "parent_role_ids": [
      "d23b3e45-803c-4b41-9895-19b98ba0741f"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 6,
    "position_x": 1260,
    "position_y": 620,
    "metadata": {
      "parent_role_ids": [
        "d23b3e45-803c-4b41-9895-19b98ba0741f"
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222222",
    "title": "DIRECTOR 2",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
    "parent_role_ids": [
      "d23b3e45-803c-4b41-9895-19b98ba0741f"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 7,
    "position_x": 950,
    "position_y": 620,
    "metadata": {
      "parent_role_ids": [
        "d23b3e45-803c-4b41-9895-19b98ba0741f"
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333333",
    "title": "DIRECTOR 3",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
    "parent_role_ids": [
      "d23b3e45-803c-4b41-9895-19b98ba0741f"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 8,
    "position_x": 640,
    "position_y": 620,
    "metadata": {
      "parent_role_ids": [
        "d23b3e45-803c-4b41-9895-19b98ba0741f"
      ]
    }
  },
  {
    "id": "44444444-4444-4444-8444-444444444444",
    "title": "CEO",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "11111111-1111-4111-8111-111111111111",
    "parent_role_ids": [
      "11111111-1111-4111-8111-111111111111",
      "22222222-2222-4222-8222-222222222222",
      "33333333-3333-4333-8333-333333333333"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 9,
    "position_x": 640,
    "position_y": 775,
    "metadata": {
      "parent_role_ids": [
        "11111111-1111-4111-8111-111111111111",
        "22222222-2222-4222-8222-222222222222",
        "33333333-3333-4333-8333-333333333333"
      ]
    }
  },
  {
    "id": "55555555-5555-4555-8555-555555555555",
    "title": "EXUCUTING ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "44444444-4444-4444-8444-444444444444",
    "parent_role_ids": [
      "44444444-4444-4444-8444-444444444444"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 428,
    "position_y": 921,
    "metadata": {
      "parent_role_ids": [
        "44444444-4444-4444-8444-444444444444"
      ]
    }
  },
  {
    "id": "66666666-6666-4666-8666-666666666666",
    "title": "COO",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "44444444-4444-4444-8444-444444444444",
    "parent_role_ids": [
      "44444444-4444-4444-8444-444444444444",
      "55555555-5555-4555-8555-555555555555"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 11,
    "position_x": 640,
    "position_y": 1085,
    "metadata": {
      "parent_role_ids": [
        "44444444-4444-4444-8444-444444444444",
        "55555555-5555-4555-8555-555555555555"
      ]
    }
  },
  {
    "id": "77777777-7777-4777-8777-777777777777",
    "title": "OPERATIONAL ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "parent_role_ids": [
      "66666666-6666-4666-8666-666666666666"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 12,
    "position_x": 1095,
    "position_y": 1240,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666"
      ]
    }
  },
  {
    "id": "e0271ebc-bf79-4340-8911-25104365efa3",
    "title": "DEVELOPEMENT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
    "parent_role_ids": [
      "99999999-9999-4999-8999-999999999999"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1607,
    "position_y": 1418,
    "metadata": {
      "parent_role_ids": [
        "99999999-9999-4999-8999-999999999999"
      ]
    }
  },
  {
    "id": "3b1d217b-2e04-481b-99dd-dd05fdb259d6",
    "title": "MAINTAINCE",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
    "parent_role_ids": [
      "99999999-9999-4999-8999-999999999999"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1303,
    "position_y": 1417,
    "metadata": {
      "parent_role_ids": [
        "99999999-9999-4999-8999-999999999999"
      ]
    }
  },
  {
    "id": "1bfcb75b-6194-43be-bc07-42bb80d79e4d",
    "title": "TESTING",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
    "parent_role_ids": [
      "99999999-9999-4999-8999-999999999999"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1014,
    "position_y": 1420,
    "metadata": {
      "parent_role_ids": [
        "99999999-9999-4999-8999-999999999999"
      ]
    }
  },
  {
    "id": "ef26490f-04bf-4fa5-a729-84cbcd08c309",
    "title": "PUBLISHER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
    "parent_role_ids": [
      "99999999-9999-4999-8999-999999999999"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -720,
    "position_y": 1420,
    "metadata": {
      "parent_role_ids": [
        "99999999-9999-4999-8999-999999999999"
      ]
    }
  },
  {
    "id": "7d32deff-e70e-4421-a9cb-fefba72d47a7",
    "title": "RND",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "parent_role_ids": [
      "66666666-6666-4666-8666-666666666666"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2140,
    "position_y": 1295,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666"
      ]
    }
  },
  {
    "id": "60080840-9733-4792-8f0e-3303b2c137b1",
    "title": "DEVELOPERS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "e0271ebc-bf79-4340-8911-25104365efa3",
    "parent_role_ids": [
      "e0271ebc-bf79-4340-8911-25104365efa3"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1607,
    "position_y": 1628,
    "metadata": {
      "parent_role_ids": [
        "e0271ebc-bf79-4340-8911-25104365efa3"
      ]
    }
  },
  {
    "id": "38653537-f5ce-4d3b-aaed-fc149544b484",
    "title": "DEVELOPERS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "3b1d217b-2e04-481b-99dd-dd05fdb259d6",
    "parent_role_ids": [
      "3b1d217b-2e04-481b-99dd-dd05fdb259d6"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1303,
    "position_y": 1627,
    "metadata": {
      "parent_role_ids": [
        "3b1d217b-2e04-481b-99dd-dd05fdb259d6"
      ]
    }
  },
  {
    "id": "fee71782-88bf-4f85-9539-b69b1a91ef74",
    "title": "TESTER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "1bfcb75b-6194-43be-bc07-42bb80d79e4d",
    "parent_role_ids": [
      "1bfcb75b-6194-43be-bc07-42bb80d79e4d"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1014,
    "position_y": 1630,
    "metadata": {
      "parent_role_ids": [
        "1bfcb75b-6194-43be-bc07-42bb80d79e4d"
      ]
    }
  },
  {
    "id": "051d4251-8ee0-49a2-8fd2-0f9cf78c65fa",
    "title": "PLAY CONSOLE MANAGER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "ef26490f-04bf-4fa5-a729-84cbcd08c309",
    "parent_role_ids": [
      "ef26490f-04bf-4fa5-a729-84cbcd08c309"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -720,
    "position_y": 1630,
    "metadata": {
      "parent_role_ids": [
        "ef26490f-04bf-4fa5-a729-84cbcd08c309"
      ]
    }
  },
  {
    "id": "45c1ae91-d59f-47b8-8389-cff3a8875222",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "60080840-9733-4792-8f0e-3303b2c137b1",
    "parent_role_ids": [
      "60080840-9733-4792-8f0e-3303b2c137b1"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1607,
    "position_y": 1838,
    "metadata": {
      "parent_role_ids": [
        "60080840-9733-4792-8f0e-3303b2c137b1"
      ]
    }
  },
  {
    "id": "57eb9227-d668-44e9-9bb2-1b95a684a1dd",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "38653537-f5ce-4d3b-aaed-fc149544b484",
    "parent_role_ids": [
      "38653537-f5ce-4d3b-aaed-fc149544b484"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1303,
    "position_y": 1837,
    "metadata": {
      "parent_role_ids": [
        "38653537-f5ce-4d3b-aaed-fc149544b484"
      ]
    }
  },
  {
    "id": "c34a9852-6ecb-4934-b74f-0ee375efdb1c",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "fee71782-88bf-4f85-9539-b69b1a91ef74",
    "parent_role_ids": [
      "fee71782-88bf-4f85-9539-b69b1a91ef74"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1014,
    "position_y": 1840,
    "metadata": {
      "parent_role_ids": [
        "fee71782-88bf-4f85-9539-b69b1a91ef74"
      ]
    }
  },
  {
    "id": "759bff87-a4de-444c-8b03-05506df47686",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "051d4251-8ee0-49a2-8fd2-0f9cf78c65fa",
    "parent_role_ids": [
      "051d4251-8ee0-49a2-8fd2-0f9cf78c65fa"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -435,
    "position_y": 1631,
    "metadata": {
      "parent_role_ids": [
        "051d4251-8ee0-49a2-8fd2-0f9cf78c65fa"
      ]
    }
  },
  {
    "id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
    "title": "PREPRODUCTION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    "parent_role_ids": [
      "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -70,
    "position_y": 2182,
    "metadata": {
      "parent_role_ids": [
        "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
      ]
    }
  },
  {
    "id": "5ffb22a2-11f2-4c03-9c3b-39ccce85f334",
    "title": "PRODUCTION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    "parent_role_ids": [
      "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 230,
    "position_y": 2182,
    "metadata": {
      "parent_role_ids": [
        "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
      ]
    }
  },
  {
    "id": "8680571f-fa34-4935-9376-3dd64f773e3b",
    "title": "POST PRODUCTION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    "parent_role_ids": [
      "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 530,
    "position_y": 2182,
    "metadata": {
      "parent_role_ids": [
        "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
      ]
    }
  },
  {
    "id": "91dac2d7-60ad-42de-b21c-042bfb1f9dfd",
    "title": "CONTENT WRITER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
    "parent_role_ids": [
      "2c482d39-2be5-48a3-a86e-38289903dd2c"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -1003,
    "position_y": 2406,
    "metadata": {
      "parent_role_ids": [
        "2c482d39-2be5-48a3-a86e-38289903dd2c"
      ]
    }
  },
  {
    "id": "defb8c15-380d-47fe-966a-18f05d885843",
    "title": "DATE MANAGEMENT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
    "parent_role_ids": [
      "2c482d39-2be5-48a3-a86e-38289903dd2c"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -685,
    "position_y": 2403,
    "metadata": {
      "parent_role_ids": [
        "2c482d39-2be5-48a3-a86e-38289903dd2c"
      ]
    }
  },
  {
    "id": "ee6ba998-d76c-4c0f-bf09-4a99d86644dc",
    "title": "SCRIPT WRITER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
    "parent_role_ids": [
      "2c482d39-2be5-48a3-a86e-38289903dd2c"
    ],
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -369,
    "position_y": 2399,
    "metadata": {
      "parent_role_ids": [
        "2c482d39-2be5-48a3-a86e-38289903dd2c"
      ]
    }
  }
];
