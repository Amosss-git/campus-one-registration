import type { CampusDb } from "@/lib/backend/types";

export const seedDb: CampusDb = {
  school: {
    id: "school-demo",
    name: "Campus One Demo Academy",
    representative: "Patric Rivera",
    email: "admin@demo.edu.ph",
    contactNumber: "+63 900 000 0000",
    schoolType: "Private school",
    targetSubdomain: "demo-campus",
    status: "draft",
    setupProgress: 72,
  },
  classes: [
    { id: "class-1", name: "Grade 7 - Integrity", adviser: "Mara Santos", students: "38", room: "A-201", status: "Ready" },
    { id: "class-2", name: "Grade 8 - Excellence", adviser: "Luis Garcia", students: "34", room: "A-204", status: "Draft" },
    { id: "class-3", name: "Grade 9 - Service", adviser: "Nina Reyes", students: "41", room: "B-105", status: "Ready" },
    { id: "class-4", name: "Grade 10 - Wisdom", adviser: "Carlo Tan", students: "36", room: "B-110", status: "Review" },
  ],
  subjects: [
    { id: "subject-1", code: "ENG-07", subject: "English 7", level: "Grade 7", units: "5", teacher: "Mara Santos" },
    { id: "subject-2", code: "MTH-08", subject: "Mathematics 8", level: "Grade 8", units: "5", teacher: "Luis Garcia" },
    { id: "subject-3", code: "SCI-09", subject: "Integrated Science 9", level: "Grade 9", units: "4", teacher: "Nina Reyes" },
    { id: "subject-4", code: "HIS-10", subject: "Philippine History", level: "Grade 10", units: "3", teacher: "Carlo Tan" },
  ],
  students: [
    { id: "C1-2026-001", name: "Alyssa Cruz", level: "Grade 7", section: "Integrity", status: "Enrolled" },
    { id: "C1-2026-018", name: "Miguel Lim", level: "Grade 8", section: "Excellence", status: "Pending" },
    { id: "C1-2026-032", name: "Bianca Ramos", level: "Grade 9", section: "Service", status: "Enrolled" },
    { id: "C1-2026-047", name: "Theo Aquino", level: "Grade 10", section: "Wisdom", status: "For Review" },
  ],
  employees: [
    { id: "emp-1", name: "Mara Santos", role: "Registrar", department: "Administration", status: "Active" },
    { id: "emp-2", name: "Luis Garcia", role: "Faculty", department: "Junior High", status: "Active" },
    { id: "emp-3", name: "Nina Reyes", role: "Finance Officer", department: "Accounting", status: "Invited" },
    { id: "emp-4", name: "Carlo Tan", role: "Guidance", department: "Student Affairs", status: "Active" },
  ],
  accounts: [
    { id: "account-1", user: "registrar@demo.edu.ph", role: "School Representative", access: "Full setup", status: "Active" },
    { id: "account-2", user: "finance@demo.edu.ph", role: "Finance Admin", access: "Fees and salary", status: "Invited" },
    { id: "account-3", user: "faculty.lead@demo.edu.ph", role: "Professor View", access: "Class records", status: "Pending" },
  ],
  fees: [
    { id: "fee-1", fee: "Tuition Plan A", coverage: "Grade 7 to 10", amount: "P 28,500", status: "Draft" },
    { id: "fee-2", fee: "Laboratory Fee", coverage: "Science classes", amount: "P 3,200", status: "Draft" },
    { id: "fee-3", fee: "Miscellaneous", coverage: "All students", amount: "P 5,750", status: "Review" },
  ],
  salary: [
    { id: "salary-1", employee: "Mara Santos", position: "Registrar", baseSalary: "P 38,000", cycle: "Monthly", status: "Ready" },
    { id: "salary-2", employee: "Luis Garcia", position: "Faculty", baseSalary: "P 42,000", cycle: "Monthly", status: "Draft" },
    { id: "salary-3", employee: "Nina Reyes", position: "Finance Officer", baseSalary: "P 36,000", cycle: "Monthly", status: "Review" },
    { id: "salary-4", employee: "Carlo Tan", position: "Guidance", baseSalary: "P 34,500", cycle: "Monthly", status: "Ready" },
  ],
  attendance: [
    { id: "attendance-1", class: "Grade 7 - Integrity", expected: "38", present: "36", absent: "2", rate: "94.7%" },
    { id: "attendance-2", class: "Grade 8 - Excellence", expected: "34", present: "31", absent: "3", rate: "91.1%" },
    { id: "attendance-3", class: "Grade 9 - Service", expected: "41", present: "39", absent: "2", rate: "95.1%" },
    { id: "attendance-4", class: "Grade 10 - Wisdom", expected: "36", present: "35", absent: "1", rate: "97.2%" },
  ],
  activities: [
    "School profile draft updated",
    "Grade 7 class list imported as placeholder",
    "Finance admin invitation prepared",
    "Attendance template configured",
  ],
  actionLogs: [],
};
