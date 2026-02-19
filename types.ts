
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription?: string;
  // image:string
}

export interface Dentist {
  id: string;
  name: string;
  role: string;
  qualification: string;
  bio: string;
  image: string;
  specialty: string;
  philosophy: string;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  message: string;
  service: string;
}

export interface Review {
  id: string;
  name: string;
  comment: string;
  rating: number;
}
