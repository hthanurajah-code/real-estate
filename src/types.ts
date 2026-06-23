export interface ProjectSlide {
  id: number;
  title: string;
  location: string;
  image: string;
  price: string;
  specs: {
    sqft: string;
    beds: number;
    baths: number;
  };
  description: string;
}

export type TimeOfDay = 'morning' | 'noon' | 'goldenHour';

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  propertyInterest: string;
  message: string;
}
