export type YearLevel =
  | 'Year One (Level 100)'
  | 'Year Two (Level 200)'
  | 'Year Three (Level 300)'
  | 'Year Four (Level 400)'
  | 'Postgraduate / NSS';

export type MembershipStatus = 'Pentecost Member' | 'Associate';

export type OfficershipStatus = 'None' | 'Deacon' | 'Deaconess' | 'Elder' | string;

export type ChurchDepartment =
  | 'Secretariat Department'
  | 'Prayer Department'
  | 'Finance Department'
  | 'Gents Wing'
  | 'Ladies Wing'
  | 'Evangelism Department'
  | 'Music and Drama'
  | 'Editorial Department'
  | 'Media'
  | 'Pre-Audit Team'
  | 'Ushering'
  | 'SCC Representatives'
  | 'Political Chamber'
  | 'Foreign Student Committee'
  | 'Transport Department'
  | 'Organizing Department'
  | 'PDP/Bible Studies Committee'
  | 'Technical Department'
  | 'Academic Board'
  | 'Alumni/Professionals Guild'
  | 'Family Unit Department'
  | 'TS Media Committee'
  | 'Pentecost Ministers Children Association'
  | 'Welfare Committee'
  | 'None / General Member';

export interface FamilyUnit {
  id: string;
  name: string;
  leader_name: string;
  leader_phone: string;
  meeting_info?: string;
  member_count?: number;
  created_at: string;
}

export interface Member {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  dob: string;
  programme: string;
  year_level: string;
  hostel: string;
  room_number: string;
  is_cop_minister_child: string;
  membership_status: MembershipStatus;
  officership_status: string;
  home_location: string;
  department: string;
  family_unit_id: string | null;
  family_unit_name?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Executive {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface DashboardStats {
  totalMembers: number;
  pentecostCount: number;
  associateCount: number;
  unassignedCount: number;
  levelBreakdown: Record<string, number>;
  departmentBreakdown: Record<string, number>;
}

export const YEAR_LEVELS: YearLevel[] = [
  'Year One (Level 100)',
  'Year Two (Level 200)',
  'Year Three (Level 300)',
  'Year Four (Level 400)',
  'Postgraduate / NSS',
];

export const MEMBERSHIP_STATUSES: MembershipStatus[] = [
  'Pentecost Member',
  'Associate',
];

export const OFFICERSHIP_OPTIONS = ['None', 'Deacon', 'Deaconess', 'Elder', 'Other'] as const;

export const CHURCH_DEPARTMENTS: ChurchDepartment[] = [
  'Secretariat Department',
  'Prayer Department',
  'Finance Department',
  'Gents Wing',
  'Ladies Wing',
  'Evangelism Department',
  'Music and Drama',
  'Editorial Department',
  'Media',
  'Pre-Audit Team',
  'Ushering',
  'SCC Representatives',
  'Political Chamber',
  'Foreign Student Committee',
  'Transport Department',
  'Organizing Department',
  'PDP/Bible Studies Committee',
  'Technical Department',
  'Academic Board',
  'Alumni/Professionals Guild',
  'Family Unit Department',
  'TS Media Committee',
  'Pentecost Ministers Children Association',
  'Welfare Committee',
  'None / General Member',
];

export interface OptionGroup {
  label: string;
  options: string[];
}

export const PROGRAMME_GROUPS: OptionGroup[] = [
  {
    label: '1. Faculty of Mining and Minerals Technology',
    options: [
      'BSc Mining Engineering',
      'BSc Minerals Engineering',
    ],
  },
  {
    label: '2. Faculty of Geosciences and Environmental Studies',
    options: [
      'BSc Geomatic Engineering',
      'BSc Geological Engineering',
      'BSc Environmental and Safety Engineering',
      'BSc Land Administration and Information Systems',
      'Diploma in General Drilling',
    ],
  },
  {
    label: '3. Faculty of Engineering',
    options: [
      'BSc Mechanical Engineering',
      'BSc Electrical and Electronic Engineering',
      'BSc Renewable Energy Engineering',
      'Diploma in Plant and Maintenance Engineering',
      'Diploma in Electrical and Electronic Engineering',
    ],
  },
  {
    label: '4. Faculty of Computing and Mathematical Sciences',
    options: [
      'BSc Mathematics',
      'BSc Statistical Data Science',
      'BSc Computer Science and Engineering',
    ],
  },
  {
    label: '5. Faculty of Integrated Management Studies',
    options: [
      'BSc Logistics and Transport Management',
      'BSc Economics and Industrial Organisation',
    ],
  },
  {
    label: '6. School of Petroleum Studies',
    options: [
      'BSc Petroleum Engineering',
      'BSc Natural Gas Engineering',
      'BSc Petroleum Geosciences and Engineering',
      'BSc Petroleum Refining and Petrochemical Engineering',
      'BSc Chemical Engineering',
    ],
  },
  {
    label: 'Postgraduate / Other',
    options: [
      'Postgraduate (MSc / MPhil / PhD)',
      'Other Programme (Specify)',
    ],
  },
];

export const SUGGESTED_PROGRAMMES: string[] = PROGRAMME_GROUPS.flatMap((g) => g.options);

export const HOSTEL_GROUPS: OptionGroup[] = [
  {
    label: 'On-Campus University Halls',
    options: [
      'KT Hall (Main Campus)',
      'Chamber of Mines Hall (Main Campus)',
      'Gold Refinery Hall (Akoon)',
      'University Hall',
    ],
  },
  {
    label: 'Agric Hill Area',
    options: [
      'Recognition Hostel (Agric Hill)',
      'Osborn Hostel (Agric Hill)',
      'The Point Hostel (Agric Hill)',
    ],
  },
  {
    label: 'Brahabebome Area',
    options: [
      'Kiviz Executive Lodge (Brahabebome)',
      'Platinum Hostel (Brahabebome)',
      'Global Hostel (Brahabebome)',
      'HarPat Hostel (Brahabebome)',
    ],
  },
  {
    label: 'Tamso Area',
    options: [
      'Manjeff Hostel (Tamso)',
      'New Excellence Hostel (Tamso)',
      'Hill View Hostel (Tamso)',
      'Maame Esi Kyere Hostel (Tamso)',
    ],
  },
  {
    label: 'Teberebe & Teberebe Junction',
    options: [
      'Holy Standard Hostel (Teberebe)',
      'Radmeh Hostel (Teberebe)',
      'AdeJoe Hostel (Teberebe Junction)',
    ],
  },
  {
    label: 'Akyempim & Afuanta Area',
    options: [
      'Agnes Minkah Hostel (Afuanta)',
      'Tandoh Hostel (Akyempim)',
      'Good Shepherd Hostel (Akyempim)',
      'Agrich Hostel (Akyempim)',
    ],
  },
  {
    label: 'Tarkwa Township, Camp City & Surroundings',
    options: [
      'Grace Star Hostel (Camp City)',
      'Grace Hostel (Tarkwa Banso)',
      'Executive Hostel (Tarkwa)',
      'Jerusalem Hostel (Tarkwa)',
      'Crystal Hostel (Brofoyedur)',
      'Alhaji Hostel (Low-Cost)',
      "Heaven's Gate Hostel (Market Circle)",
      'Credit Union Hostel (Tarkwa)',
      'Dubai Hostel (Tarkwa)',
      'Hilda Hostel (Tarkwa)',
      'Hostel El Corazon (Tarkwa)',
      'Swag Mansion Hostel (Tarkwa)',
      'Yankee Hostel (Tarkwa)',
      'Tarkwa Banso Hostel',
      'Cyanide / Bankyim Area Hostel',
      'New Atuabo / Railway Quarters Hostel',
      'Aboso / New Town Area Hostel',
    ],
  },
  {
    label: 'Other Residence',
    options: [
      'Other Hostel (Specify Name & Location)',
      'Neither a Hall nor a Hostel (Describe Location)',
    ],
  },
];

export const SUGGESTED_HOSTELS: string[] = HOSTEL_GROUPS.flatMap((g) => g.options);
