export interface PackageHighlight {
  id: string;
  text: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
  image: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  price: string;
  image: string;
  rating: number;
  reviews: number;
  shortDescription: string;
  highlights: PackageHighlight[];
  itinerary: ItineraryDay[];
}

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  packageInterest?: string;
  travelDates?: string;
  numberOfTravelers?: string;
  specialRequirements?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  packageInterest?: string;
  message?: string;
}
