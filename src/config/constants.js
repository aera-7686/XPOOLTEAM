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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "fa00ca04-831d-4afd-a63a-c8267d197704",
    "title": "CO FOUNDER'S",
    "department_id": null,
    "category": "Founder",
    "parent_role_id": "e0b04796-b21f-4a52-b06a-08f02f8d62a8",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "06883e10-cd24-4597-854e-7e7445e48048",
    "title": "PERSONAL ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "fa00ca04-831d-4afd-a63a-c8267d197704",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "f3e1237d-94d5-4f1b-b0b7-4f893f31d23f",
    "title": "PERSONAL ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "e0b04796-b21f-4a52-b06a-08f02f8d62a8",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
    "title": "MANAGING DIRECTOR",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "06883e10-cd24-4597-854e-7e7445e48048",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "11111111-1111-4111-8111-111111111111",
    "title": "DIRECTOR 1",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "22222222-2222-4222-8222-222222222222",
    "title": "DIRECTOR 2",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "33333333-3333-4333-8333-333333333333",
    "title": "DIRECTOR 3",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "44444444-4444-4444-8444-444444444444",
    "title": "CEO",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "11111111-1111-4111-8111-111111111111",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "45c1ae91-d59f-47b8-8389-cff3a8875222",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "60080840-9733-4792-8f0e-3303b2c137b1",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "7a6d0f0f-1a21-4425-b561-7a0d9fe61645",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "db7c7dc1-b8fa-47b2-a91c-efdcbfab12d0",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 530,
    "position_y": 2602,
    "metadata": {
      "parent_role_ids": [
        "db7c7dc1-b8fa-47b2-a91c-efdcbfab12d0"
      ]
    },
    "created_at": "2026-11-29T08:50:08.658+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "eecd3239-125b-4f27-ad77-09abfa3ee659",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "c35550c7-8a41-47b0-ba51-85ac2505fd5f",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 796,
    "position_y": 2602,
    "metadata": {
      "parent_role_ids": [
        "c35550c7-8a41-47b0-ba51-85ac2505fd5f"
      ]
    },
    "created_at": "2026-11-29T08:50:17.372+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "f4dd52b6-a9f6-4269-a258-79beb50fbf9c",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "88888888-8888-4888-8888-888888888888",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1421,
    "position_y": 743,
    "metadata": {
      "parent_role_ids": [
        "88888888-8888-4888-8888-888888888888"
      ]
    },
    "created_at": "2026-11-29T09:57:05.27+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "57eb9227-d668-44e9-9bb2-1b95a684a1dd",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "38653537-f5ce-4d3b-aaed-fc149544b484",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "c34a9852-6ecb-4934-b74f-0ee375efdb1c",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "fee71782-88bf-4f85-9539-b69b1a91ef74",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "3e02245a-6363-4940-9197-abb37c01f806",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "903f37d9-a0f8-4bfa-8563-44b6c6467ebf",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -4,
    "position_y": 2580,
    "metadata": {
      "parent_role_ids": [
        "903f37d9-a0f8-4bfa-8563-44b6c6467ebf"
      ]
    },
    "created_at": "2026-11-29T08:50:53.468+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "f6ef4638-d22d-44a0-a794-ceb92bc58240",
    "title": "PRESENTER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1315,
    "position_y": 2181,
    "metadata": {
      "parent_role_ids": [
        "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
        "635a2ec1-2754-4b83-b6fa-a7f4cbeef856"
      ]
    },
    "created_at": "2026-11-29T08:52:27.979+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "37c6f8a5-1499-4564-b8a5-7d777055fc25",
    "title": "COLLAB HANDLING",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "f6ef4638-d22d-44a0-a794-ceb92bc58240",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1316,
    "position_y": 2388,
    "metadata": {
      "parent_role_ids": [
        "f6ef4638-d22d-44a0-a794-ceb92bc58240"
      ]
    },
    "created_at": "2026-11-29T08:53:15.282+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "b1def44a-5201-4384-8f2c-6f835156cbf5",
    "title": "PROOF VERIFIER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "7d32deff-e70e-4421-a9cb-fefba72d47a7",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2140,
    "position_y": 1515,
    "metadata": {
      "parent_role_ids": [
        "7d32deff-e70e-4421-a9cb-fefba72d47a7",
        "88888888-8888-4888-8888-888888888888"
      ]
    },
    "created_at": "2026-11-29T08:58:27.685+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "0677f76f-c06e-442d-91c9-744f0893a69f",
    "title": "DATA ANALYST",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "7d32deff-e70e-4421-a9cb-fefba72d47a7",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2323,
    "position_y": 1624,
    "metadata": {
      "parent_role_ids": [
        "7d32deff-e70e-4421-a9cb-fefba72d47a7",
        "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee"
      ]
    },
    "created_at": "2026-11-29T08:58:55.398+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "a73366d0-8156-497b-a99b-e2e86a37b041",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2db6d34b-cd33-4fc7-90e0-0e07638cedaa",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2989,
    "position_y": 1504,
    "metadata": {
      "parent_role_ids": [
        "2db6d34b-cd33-4fc7-90e0-0e07638cedaa"
      ]
    },
    "created_at": "2026-11-29T09:04:46.99+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "cd45b973-19c7-4d45-98a0-4e159ea8182b",
    "title": "ORGANIZER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "b1def44a-5201-4384-8f2c-6f835156cbf5",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1951,
    "position_y": 1717,
    "metadata": {
      "parent_role_ids": [
        "b1def44a-5201-4384-8f2c-6f835156cbf5"
      ]
    },
    "created_at": "2026-11-29T09:05:30.503+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "bff211c7-8cf8-4bf0-aa70-7556fdd92927",
    "title": "NOTICATION HANDLING",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "8680571f-fa34-4935-9376-3dd64f773e3b",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 885,
    "position_y": 2182,
    "metadata": {
      "parent_role_ids": [
        "8680571f-fa34-4935-9376-3dd64f773e3b"
      ]
    },
    "created_at": "2026-11-29T09:06:27.109+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "f2d389d3-59ff-4f94-bbdd-1e6d238365ef",
    "title": "DRIVER SUPPORT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1614,
    "position_y": 2386,
    "metadata": {
      "parent_role_ids": [
        "dddddddd-dddd-4ddd-8ddd-dddddddddddd"
      ]
    },
    "created_at": "2026-11-29T09:07:35.851+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
    "title": "PREPRODUCTION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "5ffb22a2-11f2-4c03-9c3b-39ccce85f334",
    "title": "PRODUCTION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "8680571f-fa34-4935-9376-3dd64f773e3b",
    "title": "POST PRODUCTION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "635a2ec1-2754-4b83-b6fa-a7f4cbeef856",
    "title": "CONTRACT MANAGEMENT EXECUTIVE",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "88888888-8888-4888-8888-888888888888",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2044,
    "position_y": 769,
    "metadata": {
      "parent_role_ids": [
        "88888888-8888-4888-8888-888888888888"
      ]
    },
    "created_at": "2026-11-29T09:53:26.256+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "91d19922-e938-4f10-9480-552ebf619ef1",
    "title": "ACCOUNTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -371,
    "position_y": 501,
    "metadata": {
      "parent_role_ids": [
        "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee"
      ]
    },
    "created_at": "2026-11-29T10:00:59.995+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "1bfcb75b-6194-43be-bc07-42bb80d79e4d",
    "title": "TESTING",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "759bff87-a4de-444c-8b03-05506df47686",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "051d4251-8ee0-49a2-8fd2-0f9cf78c65fa",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "91dac2d7-60ad-42de-b21c-042bfb1f9dfd",
    "title": "CONTENT WRITER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "defb8c15-380d-47fe-966a-18f05d885843",
    "title": "DATE MANAGEMENT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "ee6ba998-d76c-4c0f-bf09-4a99d86644dc",
    "title": "SCRIPT WRITER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "2c482d39-2be5-48a3-a86e-38289903dd2c",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "204dae81-58c3-4c2c-9986-c7a3ffb416f7",
    "title": "USER ANALYST",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "0677f76f-c06e-442d-91c9-744f0893a69f",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2152,
    "position_y": 1930,
    "metadata": {
      "parent_role_ids": [
        "0677f76f-c06e-442d-91c9-744f0893a69f"
      ]
    },
    "created_at": "2026-11-29T09:04:37.85+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "9631138c-5683-4b76-800b-5d6fa91972b7",
    "title": "FINANCIAL ANLYST",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 90,
    "position_y": 497,
    "metadata": {
      "parent_role_ids": [
        "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee"
      ]
    },
    "created_at": "2026-11-29T10:04:39.063+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "aaacda3c-584c-42c2-ba4b-e631e8144c34",
    "title": "TAX & COMPLIANCE EXCUTIVE",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": -661,
    "position_y": 474,
    "metadata": {
      "parent_role_ids": [
        "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee"
      ]
    },
    "created_at": "2026-11-29T10:10:57.749+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "903f37d9-a0f8-4bfa-8563-44b6c6467ebf",
    "title": "CAMERA MAN",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "5ffb22a2-11f2-4c03-9c3b-39ccce85f334",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 0,
    "position_y": 2388,
    "metadata": {
      "parent_role_ids": [
        "5ffb22a2-11f2-4c03-9c3b-39ccce85f334"
      ]
    },
    "created_at": "2026-11-29T08:48:07.926+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "e1e0c2b3-3291-413f-a3fe-b9480d194bf6",
    "title": "INTERRVIEWER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2534,
    "position_y": 702,
    "metadata": {
      "parent_role_ids": [
        "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
      ]
    },
    "created_at": "2026-11-29T09:36:12.035+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "30debb7f-8e55-466e-b37b-7f59603560e8",
    "title": "INTERNS MANAGER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2837,
    "position_y": 703,
    "metadata": {
      "parent_role_ids": [
        "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
      ]
    },
    "created_at": "2026-11-29T09:36:43.239+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "f7bf8e82-579f-4d4e-a22f-e0032770b062",
    "title": "DOCUMENTATION",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "88888888-8888-4888-8888-888888888888",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2053,
    "position_y": 598,
    "metadata": {
      "parent_role_ids": [
        "88888888-8888-4888-8888-888888888888",
        "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
      ]
    },
    "created_at": "2026-11-29T09:38:01.918+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "7cc9542d-1489-481c-85b6-90af140a0756",
    "title": "INETRNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "f2d389d3-59ff-4f94-bbdd-1e6d238365ef",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1614,
    "position_y": 2596,
    "metadata": {
      "parent_role_ids": [
        "f2d389d3-59ff-4f94-bbdd-1e6d238365ef"
      ]
    },
    "created_at": "2026-11-29T09:10:05.275+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "e0271ebc-bf79-4340-8911-25104365efa3",
    "title": "DEVELOPEMENT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "3b1d217b-2e04-481b-99dd-dd05fdb259d6",
    "title": "MAINTAINCE",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "ef26490f-04bf-4fa5-a729-84cbcd08c309",
    "title": "PUBLISHER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "99999999-9999-4999-8999-999999999999",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "7d32deff-e70e-4421-a9cb-fefba72d47a7",
    "title": "RND",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "60080840-9733-4792-8f0e-3303b2c137b1",
    "title": "DEVELOPERS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "e0271ebc-bf79-4340-8911-25104365efa3",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "38653537-f5ce-4d3b-aaed-fc149544b484",
    "title": "DEVELOPERS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "3b1d217b-2e04-481b-99dd-dd05fdb259d6",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "fee71782-88bf-4f85-9539-b69b1a91ef74",
    "title": "TESTER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "1bfcb75b-6194-43be-bc07-42bb80d79e4d",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "051d4251-8ee0-49a2-8fd2-0f9cf78c65fa",
    "title": "PLAY CONSOLE MANAGER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "ef26490f-04bf-4fa5-a729-84cbcd08c309",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "431b7d23-9561-4fb4-a5ee-c1def97cb10d",
    "title": "TRAINEE",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 3107,
    "position_y": 700,
    "metadata": {
      "parent_role_ids": [
        "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
      ]
    },
    "created_at": "2026-11-29T09:43:23.473+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "9c19faf8-f514-4015-8957-334f3032693f",
    "title": "PAYROLL EXECUTIVE",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 3280,
    "position_y": 462,
    "metadata": {
      "parent_role_ids": [
        "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
        "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee"
      ]
    },
    "created_at": "2026-11-29T09:45:45.646+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "e24ff1aa-d090-42b0-8624-24a9d63a9825",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "9c19faf8-f514-4015-8957-334f3032693f",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 3562,
    "position_y": 464,
    "metadata": {
      "parent_role_ids": [
        "9c19faf8-f514-4015-8957-334f3032693f"
      ]
    },
    "created_at": "2026-11-29T09:46:03.915+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "81a4d039-92bd-4b5f-933d-5f09eae630b0",
    "title": "ASSITANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "431b7d23-9561-4fb4-a5ee-c1def97cb10d",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 3107,
    "position_y": 882,
    "metadata": {
      "parent_role_ids": [
        "431b7d23-9561-4fb4-a5ee-c1def97cb10d"
      ]
    },
    "created_at": "2026-11-29T09:46:36.491+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "1faf9c90-3e50-47a6-b36e-0625636aeb89",
    "title": "ACTORS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "5ffb22a2-11f2-4c03-9c3b-39ccce85f334",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 261,
    "position_y": 2479,
    "metadata": {
      "parent_role_ids": [
        "5ffb22a2-11f2-4c03-9c3b-39ccce85f334"
      ]
    },
    "created_at": "2026-11-29T08:48:20.717+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "1c2fae3b-3c99-4825-b15c-9fa0c29d994f",
    "title": "INTERNS",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "cb30d2b5-aeae-4947-a80e-abf13b56a79f",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1899,
    "position_y": 2598,
    "metadata": {
      "parent_role_ids": [
        "cb30d2b5-aeae-4947-a80e-abf13b56a79f"
      ]
    },
    "created_at": "2026-11-29T09:10:15.745+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "838f56aa-58fb-44c0-aa46-57836aee9d1b",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "6d9938f7-60a3-4edd-bf0e-099a5a8047a1",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2165,
    "position_y": 2596,
    "metadata": {
      "parent_role_ids": [
        "6d9938f7-60a3-4edd-bf0e-099a5a8047a1"
      ]
    },
    "created_at": "2026-11-29T09:10:24.266+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "aaf8fd10-35b7-4d7e-ae93-08f3b52ff44e",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 3310,
    "position_y": 291,
    "metadata": {
      "parent_role_ids": [
        "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
      ]
    },
    "created_at": "2026-11-29T09:35:33.861+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "55555555-5555-4555-8555-555555555555",
    "title": "EXUCUTING ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "44444444-4444-4444-8444-444444444444",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "db7c7dc1-b8fa-47b2-a91c-efdcbfab12d0",
    "title": "PHOTO EDITOR",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "8680571f-fa34-4935-9376-3dd64f773e3b",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 530,
    "position_y": 2392,
    "metadata": {
      "parent_role_ids": [
        "8680571f-fa34-4935-9376-3dd64f773e3b"
      ]
    },
    "created_at": "2026-11-29T08:49:10.541+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "c35550c7-8a41-47b0-ba51-85ac2505fd5f",
    "title": "VIDEO EDITOR",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "8680571f-fa34-4935-9376-3dd64f773e3b",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 796,
    "position_y": 2392,
    "metadata": {
      "parent_role_ids": [
        "8680571f-fa34-4935-9376-3dd64f773e3b"
      ]
    },
    "created_at": "2026-11-29T08:49:27.264+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "4408bb1f-a9cb-4e91-adc3-8018638fdd36",
    "title": "PUBLISHER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "8680571f-fa34-4935-9376-3dd64f773e3b",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1056,
    "position_y": 2391,
    "metadata": {
      "parent_role_ids": [
        "8680571f-fa34-4935-9376-3dd64f773e3b"
      ]
    },
    "created_at": "2026-11-29T08:49:45.044+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "d15bf034-e1fa-4e08-8b42-ff698cbd92fa",
    "title": "ASSISTANT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "4408bb1f-a9cb-4e91-adc3-8018638fdd36",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1056,
    "position_y": 2601,
    "metadata": {
      "parent_role_ids": [
        "4408bb1f-a9cb-4e91-adc3-8018638fdd36"
      ]
    },
    "created_at": "2026-11-29T08:50:32.078+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "2db6d34b-cd33-4fc7-90e0-0e07638cedaa",
    "title": "VERIFIER",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "7d32deff-e70e-4421-a9cb-fefba72d47a7",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2701,
    "position_y": 1508,
    "metadata": {
      "parent_role_ids": [
        "7d32deff-e70e-4421-a9cb-fefba72d47a7",
        "ef26490f-04bf-4fa5-a729-84cbcd08c309"
      ]
    },
    "created_at": "2026-11-29T08:59:30.352+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "cb30d2b5-aeae-4947-a80e-abf13b56a79f",
    "title": "RIDER SUPPORT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 1899,
    "position_y": 2388,
    "metadata": {
      "parent_role_ids": [
        "dddddddd-dddd-4ddd-8ddd-dddddddddddd"
      ]
    },
    "created_at": "2026-11-29T09:07:49.084+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "6d9938f7-60a3-4edd-bf0e-099a5a8047a1",
    "title": "LIVE SUPPORT",
    "department_id": null,
    "category": "Team Lead",
    "parent_role_id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 10,
    "position_x": 2165,
    "position_y": 2386,
    "metadata": {
      "parent_role_ids": [
        "dddddddd-dddd-4ddd-8ddd-dddddddddddd"
      ]
    },
    "created_at": "2026-11-29T09:08:20.2+00:00",
    "updated_at": "2026-11-29T10:42:25.596+00:00"
  },
  {
    "id": "66666666-6666-4666-8666-666666666666",
    "title": "COO",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "44444444-4444-4444-8444-444444444444",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "77777777-7777-4777-8777-777777777777",
    "title": "OPERATIONAL ASSISTANT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "88888888-8888-4888-8888-888888888888",
    "title": "LEGAL TEAM",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "06883e10-cd24-4597-854e-7e7445e48048",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "99999999-9999-4999-8999-999999999999",
    "title": "TECHNOLOGY AND ENGINEERING",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    "title": "MARKETING",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    "title": "CHRO",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
    "employee_id": null,
    "description": "",
    "responsibilities": [],
    "employment_type": "Full-time",
    "is_vacant": true,
    "status": "Active",
    "display_order": 17,
    "position_x": 2700,
    "position_y": 250,
    "metadata": {
      "parent_role_ids": [
        "66666666-6666-4666-8666-666666666666",
        "77777777-7777-4777-8777-777777777777"
      ]
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    "title": "CUSTOMER SUPPORT",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "66666666-6666-4666-8666-666666666666",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  },
  {
    "id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    "title": "FINANCE & ACCOUNTS",
    "department_id": null,
    "category": "Executive Leadership",
    "parent_role_id": "d23b3e45-803c-4b41-9895-19b98ba0741f",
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
    },
    "created_at": "2026-11-29T10:53:02.476+00:00",
    "updated_at": "2026-11-29T10:53:02.476+00:00"
  }
];
