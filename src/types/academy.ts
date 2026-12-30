export type FeeBasis = 'unspecified' | 'per month' | 'one-time' | 'per course';

export interface CourseItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  duration: string;
  feeAmount: string;
  feeBasis: FeeBasis;
  teacherName: string;
  teacherSlug: string;
  topics: string[];
  audience: string;
  learningApproach: string;
  imageUrl: string;
  imageCaption?: string;
  sortOrder: number;
}

export interface TeacherProfile {
  id: string;
  slug: string;
  name: string;
  teachingAreas: string[];
  summary: string;
  bio: string;
  photoUrl: string;
  sortOrder: number;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  sortOrder: number;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  dateLabel: string;
  summary: string;
  description: string;
  collaborators: string[];
  imageUrl: string;
  imageStatusNote: string;
  sortOrder: number;
}

export type GalleryCategory = 'Seminars' | 'STEM Events' | 'Posters' | 'Robotics' | 'Programming' | 'Electronics';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  imageUrl: string;
  isIllustrative: boolean;
  sortOrder: number;
}

export interface OlympiadConfig {
  eventName: string;
  subtitle: string;
  intro: string;
  individualFee: string;
  teamFee: string;
  registrationUrl: string;
  ambassadorUrl: string;
  clubPartnerUrl: string;
}

export interface ContactConfig {
  whatsappDisplay: string;
  whatsappNumber: string;
  email: string;
  officeAddress: string;
}

export type EnquiryType = 'course' | 'general' | 'partnership';
export type EnquiryStatus = 'new' | 'reviewed' | 'resolved';

export interface EnquiryPayload {
  enquiryType: EnquiryType;
  name: string;
  contact: string;
  course: string;
  message: string;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: string;
  status: EnquiryStatus;
  createdAt?: string;
}

export interface AcademyContent {
  courses: CourseItem[];
  teachers: TeacherProfile[];
  founders: FounderProfile[];
  events: EventItem[];
  gallery: GalleryItem[];
  olympiad: OlympiadConfig;
  contact: ContactConfig;
}
