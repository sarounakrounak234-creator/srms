import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ClassInput {
    name: string;
}
export interface ResultInput {
    marks: bigint;
    subjectId: bigint;
    studentRollId: string;
}
export type Timestamp = bigint;
export interface SubjectResult {
    marks: bigint;
    subject: Subject;
}
export interface Class {
    id: bigint;
    name: string;
}
export interface StudentInput {
    name: string;
    classId: bigint;
    rollId: string;
}
export interface NoticeInput {
    title: string;
    content: string;
}
export interface SubjectInput {
    name: string;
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
export interface Notice {
    id: bigint;
    title: string;
    content: string;
    createdAt: Timestamp;
}
export interface Subject {
    id: bigint;
    name: string;
}
export interface Student {
    id: bigint;
    name: string;
    classId: bigint;
    rollId: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addClass(input: ClassInput): Promise<Class>;
    addNotice(input: NoticeInput): Promise<Notice>;
    addResult(input: ResultInput): Promise<Result>;
    addStudent(input: StudentInput): Promise<Student>;
    addSubject(input: SubjectInput): Promise<Subject>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteClass(id: bigint): Promise<boolean>;
    deleteNotice(id: bigint): Promise<boolean>;
    deleteResult(id: bigint): Promise<boolean>;
    deleteStudent(id: bigint): Promise<boolean>;
    deleteSubject(id: bigint): Promise<boolean>;
    getCallerUserRole(): Promise<UserRole>;
    getClass(id: bigint): Promise<Class | null>;
    getClasses(): Promise<Array<Class>>;
    getDashboardStats(): Promise<{
        totalClasses: bigint;
        totalResults: bigint;
        totalStudents: bigint;
        totalSubjects: bigint;
    }>;
    getNotice(id: bigint): Promise<Notice | null>;
    getNotices(): Promise<Array<Notice>>;
    getResult(id: bigint): Promise<Result | null>;
    getResults(): Promise<Array<Result>>;
    getStudent(id: bigint): Promise<Student | null>;
    getStudents(): Promise<Array<Student>>;
    getSubject(id: bigint): Promise<Subject | null>;
    getSubjects(): Promise<Array<Subject>>;
    isCallerAdmin(): Promise<boolean>;
    searchStudentResult(rollId: string, classId: bigint): Promise<StudentResultSummary | null>;
    updateClass(id: bigint, input: ClassInput): Promise<boolean>;
    updateNotice(id: bigint, input: NoticeInput): Promise<boolean>;
    updateResult(id: bigint, input: ResultInput): Promise<boolean>;
    updateStudent(id: bigint, input: StudentInput): Promise<boolean>;
    updateSubject(id: bigint, input: SubjectInput): Promise<boolean>;
}
