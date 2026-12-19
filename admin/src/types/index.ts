export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type PaymentStatus = "paid" | "partial" | "unpaid";
export type Gender = "female" | "male";

export interface Appointment {
  id: number;
  patientName: string;
  patientId: number;
  phone: string;
  doctorId: number;
  doctorName: string;
  treatment: string;
  date: string; // ISO yyyy-mm-dd
  time: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface Patient {
  id: number;
  name: string;
  gender: Gender;
  age: number;
  phone: string;
  email: string;
  city: string;
  address: string;
  joinedAt: string;
  bloodType: string;
  allergies: string;
  notes: PatientNote[];
  treatments: PatientTreatment[];
  payments: PatientPayment[];
}

export interface PatientNote {
  id: number;
  date: string;
  author: string;
  text: string;
}

export interface PatientTreatment {
  id: number;
  name: string;
  doctor: string;
  date: string;
  sessionsDone: number;
  sessionsTotal: number;
  status: "در حال درمان" | "تکمیل شده";
}

export interface PatientPayment {
  id: number;
  date: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  description: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  image: string;
  phone: string;
  email: string;
  experienceYears: number;
  schedule: WorkingDay[];
  isActive: boolean;
}

export interface WorkingDay {
  day: string;
  from: string;
  to: string;
  active: boolean;
}

export interface Treatment {
  id: number;
  name: string;
  category: string;
  price: number; // AFN
  durationMinutes: number;
  description: string;
  image: string;
  isActive: boolean;
}

export interface Session {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  treatment: string;
  sessionNumber: number;
  sessionsTotal: number;
  date: string;
  notes: string;
  progress: number; // 0-100
  followUpDate: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  published: boolean;
  createdAt: string;
}

export interface Payment {
  id: number;
  invoiceNo: string;
  patientId: number;
  patientName: string;
  treatment: string;
  totalAmount: number;
  paidAmount: number;
  method: "نقدی" | "کارت" | "حواله بانکی";
  status: PaymentStatus;
  date: string;
}

export interface StaffMember {
  id: number;
  name: string;
  role: string;
  phone: string;
  email: string;
  permissions: string[];
  isActive: boolean;
}

export interface TestimonialItem {
  id: number;
  name: string;
  treatment: string;
  text: string;
  rating: number;
  published: boolean;
}

export interface Activity {
  id: number;
  type: "appointment" | "payment" | "patient" | "session";
  title: string;
  detail: string;
  time: string;
}

export interface MonthlyPoint {
  label: string;
  value: number;
}
