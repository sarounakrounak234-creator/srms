export interface Class {
  id: bigint;
  name: string;
}

export interface ClassInput {
  name: string;
}

export interface Subject {
  id: bigint;
  name: string;
}

export interface SubjectInput {
  name: string;
}

export interface Student {
  id: bigint;
  name: string;
  classId: bigint;
  rollId: string;
}

export interface StudentInput {
  name: string;
  classId: bigint;
  rollId: string;
}

export interface SubjectResult {
  marks: bigint;
  subject: Subject;
}

export interface StudentResultSummary {
  total: bigint;
  results: Array<SubjectResult>;
  student: Student;
  percentage: number;
}

export interface Result {
  id: bigint;
  marks: bigint;
  subjectId: bigint;
  studentRollId: string;
}

export interface ResultInput {
  marks: bigint;
  subjectId: bigint;
  studentRollId: string;
}

export interface Notice {
  id: bigint;
  title: string;
  content: string;
  createdAt: bigint;
}

export interface NoticeInput {
  title: string;
  content: string;
}

export interface DashboardStats {
  totalClasses: bigint;
  totalResults: bigint;
  totalStudents: bigint;
  totalSubjects: bigint;
}
