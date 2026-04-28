export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  area?: string | null;
  createdAt: Date;
  read: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PracticeArea {
  icon: string;
  title: string;
  description: string;
  items: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}
