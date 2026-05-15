export type NavItem = {
  label: string;
  href: string;
  marker: string;
  children?: NavChild[];
};

export type NavChild = {
  label: string;
  tab: string;
};

export function getActiveChild(parentHref: string, tab?: string | string[]) {
  const tabValue = Array.isArray(tab) ? tab[0] : tab;
  const parent = navItems.find((item) => item.href === parentHref);

  return parent?.children?.find((child) => child.tab === tabValue);
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", marker: "DB" },
  {
    label: "General Settings",
    href: "/general-settings",
    marker: "GS",
    children: [
      { label: "School Profile", tab: "school-profile" },
      { label: "Branding", tab: "branding" },
      { label: "Address & Contact", tab: "address-contact" },
    ],
  },
  {
    label: "Classes",
    href: "/classes",
    marker: "CL",
    children: [
      { label: "Class List", tab: "class-list" },
      { label: "Sections", tab: "sections" },
      { label: "Room Assignment", tab: "room-assignment" },
    ],
  },
  {
    label: "Subjects",
    href: "/subjects",
    marker: "SB",
    children: [
      { label: "Subject List", tab: "subject-list" },
      { label: "Curriculum", tab: "curriculum" },
      { label: "Assign Teachers", tab: "assign-teachers" },
    ],
  },
  {
    label: "Students",
    href: "/students",
    marker: "ST",
    children: [
      { label: "Student Records", tab: "student-records" },
      { label: "Enrollment", tab: "enrollment" },
      { label: "ID Templates", tab: "id-templates" },
    ],
  },
  {
    label: "Employees",
    href: "/employees",
    marker: "EM",
    children: [
      { label: "Directory", tab: "directory" },
      { label: "Departments", tab: "departments" },
      { label: "Roles", tab: "roles" },
    ],
  },
  {
    label: "Accounts",
    href: "/accounts",
    marker: "AC",
    children: [
      { label: "Admin Users", tab: "admin-users" },
      { label: "Permissions", tab: "permissions" },
      { label: "Invitations", tab: "invitations" },
    ],
  },
  {
    label: "Fees",
    href: "/fees",
    marker: "FE",
    children: [
      { label: "Fee Structure", tab: "fee-structure" },
      { label: "Collections", tab: "collections" },
      { label: "Reports", tab: "reports" },
    ],
  },
  {
    label: "Salary",
    href: "/salary",
    marker: "SA",
    children: [
      { label: "Payroll Setup", tab: "payroll-setup" },
      { label: "Allowances", tab: "allowances" },
      { label: "Payslips", tab: "payslips" },
    ],
  },
  {
    label: "Attendance",
    href: "/attendance",
    marker: "AT",
    children: [
      { label: "Daily Monitor", tab: "daily-monitor" },
      { label: "Class Reports", tab: "class-reports" },
      { label: "Alerts", tab: "alerts" },
    ],
  },
];

export const classes = [
  { name: "Grade 7 - Integrity", adviser: "Mara Santos", students: "38", room: "A-201", status: "Ready" },
  { name: "Grade 8 - Excellence", adviser: "Luis Garcia", students: "34", room: "A-204", status: "Draft" },
  { name: "Grade 9 - Service", adviser: "Nina Reyes", students: "41", room: "B-105", status: "Ready" },
  { name: "Grade 10 - Wisdom", adviser: "Carlo Tan", students: "36", room: "B-110", status: "Review" },
];

export const students = [
  { id: "C1-2026-001", name: "Alyssa Cruz", level: "Grade 7", section: "Integrity", status: "Enrolled" },
  { id: "C1-2026-018", name: "Miguel Lim", level: "Grade 8", section: "Excellence", status: "Pending" },
  { id: "C1-2026-032", name: "Bianca Ramos", level: "Grade 9", section: "Service", status: "Enrolled" },
  { id: "C1-2026-047", name: "Theo Aquino", level: "Grade 10", section: "Wisdom", status: "For Review" },
];

export const employees = [
  { name: "Mara Santos", role: "Registrar", department: "Administration", status: "Active" },
  { name: "Luis Garcia", role: "Faculty", department: "Junior High", status: "Active" },
  { name: "Nina Reyes", role: "Finance Officer", department: "Accounting", status: "Invited" },
  { name: "Carlo Tan", role: "Guidance", department: "Student Affairs", status: "Active" },
];

export const subjects = [
  { code: "ENG-07", subject: "English 7", level: "Grade 7", units: "5", teacher: "Mara Santos" },
  { code: "MTH-08", subject: "Mathematics 8", level: "Grade 8", units: "5", teacher: "Luis Garcia" },
  { code: "SCI-09", subject: "Integrated Science 9", level: "Grade 9", units: "4", teacher: "Nina Reyes" },
  { code: "HIS-10", subject: "Philippine History", level: "Grade 10", units: "3", teacher: "Carlo Tan" },
];

export const accounts = [
  { user: "registrar@demo.edu.ph", role: "School Representative", access: "Full setup", status: "Active" },
  { user: "finance@demo.edu.ph", role: "Finance Admin", access: "Fees and salary", status: "Invited" },
  { user: "faculty.lead@demo.edu.ph", role: "Professor View", access: "Class records", status: "Pending" },
];

export const activities = [
  "School profile draft updated",
  "Grade 7 class list imported as placeholder",
  "Finance admin invitation prepared",
  "Attendance template configured",
];
