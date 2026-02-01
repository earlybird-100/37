
export interface Car {
  id: string;
  name: string;
  brand: string;
  monthlyRentalPrice: number;
  monthlyLeasePrice: number;
  image: string;
  tags: string[];
  specs: {
    fuel: string;
    type: string;
  };
}

export interface QuoteRequest {
  id: string;
  customerName: string;
  phone: string;
  carName: string;
  serviceType: 'rental' | 'lease';
  status: 'pending' | 'completed';
  createdAt: string;
}

export interface SiteConfig {
  brandName: string;
  primaryColor: string;
  heroTitle: string;
  heroSubtitle: string;
  logoUrl: string;
  contactPhone: string;
  contactEmail: string;
  contactHours: string;
  footerInfo: string;
}
