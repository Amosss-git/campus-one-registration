import type { ResourceName } from "@/lib/backend/types";

export type FieldConfig = {
  key: string;
  label: string;
  placeholder: string;
};

export type ResourceConfig = {
  resource: ResourceName;
  title: string;
  description: string;
  statusLabel: string;
  fields: FieldConfig[];
  columns: string[];
};

export const resourceConfigs: Record<ResourceName, ResourceConfig> = {
  classes: {
    resource: "classes",
    title: "Class Setup",
    description: "Create class sections, assign advisers, rooms, and setup readiness statuses.",
    statusLabel: "Class setup records",
    fields: [
      { key: "name", label: "Class Name", placeholder: "Grade 7 - Integrity" },
      { key: "adviser", label: "Adviser", placeholder: "Mara Santos" },
      { key: "students", label: "Students", placeholder: "38" },
      { key: "room", label: "Room", placeholder: "A-201" },
      { key: "status", label: "Status", placeholder: "Ready / Draft / Review" },
    ],
    columns: ["name", "adviser", "students", "room", "status"],
  },
  subjects: {
    resource: "subjects",
    title: "Subject Setup",
    description: "Manage subject offerings, grade levels, units, and assigned teachers.",
    statusLabel: "Subject records",
    fields: [
      { key: "code", label: "Code", placeholder: "ENG-07" },
      { key: "subject", label: "Subject", placeholder: "English 7" },
      { key: "level", label: "Level", placeholder: "Grade 7" },
      { key: "units", label: "Units", placeholder: "5" },
      { key: "teacher", label: "Teacher", placeholder: "Mara Santos" },
    ],
    columns: ["code", "subject", "level", "units", "teacher"],
  },
  students: {
    resource: "students",
    title: "Student Setup",
    description: "Prepare student records and enrollment statuses for the future student service.",
    statusLabel: "Student records",
    fields: [
      { key: "id", label: "Student ID", placeholder: "C1-2026-100" },
      { key: "name", label: "Name", placeholder: "Alyssa Cruz" },
      { key: "level", label: "Level", placeholder: "Grade 7" },
      { key: "section", label: "Section", placeholder: "Integrity" },
      { key: "status", label: "Status", placeholder: "Enrolled / Pending" },
    ],
    columns: ["id", "name", "level", "section", "status"],
  },
  employees: {
    resource: "employees",
    title: "Employee Setup",
    description: "Add faculty and admin staff who will later use admin and professor views.",
    statusLabel: "Employee records",
    fields: [
      { key: "name", label: "Name", placeholder: "Luis Garcia" },
      { key: "role", label: "Role", placeholder: "Faculty" },
      { key: "department", label: "Department", placeholder: "Junior High" },
      { key: "status", label: "Status", placeholder: "Active / Invited" },
    ],
    columns: ["name", "role", "department", "status"],
  },
  accounts: {
    resource: "accounts",
    title: "Account Setup",
    description: "Invite school admins and define initial access for registration/admin modules.",
    statusLabel: "Account records",
    fields: [
      { key: "user", label: "User Email", placeholder: "registrar@demo.edu.ph" },
      { key: "role", label: "Role", placeholder: "School Representative" },
      { key: "access", label: "Access", placeholder: "Full setup" },
      { key: "status", label: "Status", placeholder: "Active / Invited" },
    ],
    columns: ["user", "role", "access", "status"],
  },
  fees: {
    resource: "fees",
    title: "Fee Setup",
    description: "Draft tuition, miscellaneous fees, and collection statuses.",
    statusLabel: "Fee records",
    fields: [
      { key: "fee", label: "Fee Name", placeholder: "Tuition Plan A" },
      { key: "coverage", label: "Coverage", placeholder: "Grade 7 to 10" },
      { key: "amount", label: "Amount", placeholder: "P 28,500" },
      { key: "status", label: "Status", placeholder: "Draft / Review" },
    ],
    columns: ["fee", "coverage", "amount", "status"],
  },
  salary: {
    resource: "salary",
    title: "Salary Setup",
    description: "Prepare payroll rows for employee salary and payslip setup.",
    statusLabel: "Payroll records",
    fields: [
      { key: "employee", label: "Employee", placeholder: "Mara Santos" },
      { key: "position", label: "Position", placeholder: "Registrar" },
      { key: "baseSalary", label: "Base Salary", placeholder: "P 38,000" },
      { key: "cycle", label: "Cycle", placeholder: "Monthly" },
      { key: "status", label: "Status", placeholder: "Ready / Draft" },
    ],
    columns: ["employee", "position", "baseSalary", "cycle", "status"],
  },
  attendance: {
    resource: "attendance",
    title: "Attendance Setup",
    description: "Monitor class attendance placeholders and readiness for daily reporting.",
    statusLabel: "Attendance rows",
    fields: [
      { key: "class", label: "Class", placeholder: "Grade 7 - Integrity" },
      { key: "expected", label: "Expected", placeholder: "38" },
      { key: "present", label: "Present", placeholder: "36" },
      { key: "absent", label: "Absent", placeholder: "2" },
      { key: "rate", label: "Rate", placeholder: "94.7%" },
    ],
    columns: ["class", "expected", "present", "absent", "rate"],
  },
};
