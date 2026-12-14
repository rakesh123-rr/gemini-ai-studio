export type TradeCategory = 'plumbing' | 'electrical' | 'painting';
export type CatalogKind = 'service' | 'material';
export type AvailabilityWindow = 'today' | '48h' | 'week';

export type BookingStepStatus =
  | 'confirmed'
  | 'assigned'
  | 'en_route'
  | 'in_progress'
  | 'completed';

export interface ItemVariant {
  id: string;
  label: string;
  detail: string;
  price: number;
  duration: string;
  includesInstall: boolean;
}

export interface Review {
  id: string;
  author: string;
  neighborhood: string;
  date: string;
  rating: number;
  workPerformed: string;
  comment: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  trade: TradeCategory;
  kind: CatalogKind;
  summary: string;
  description: string;
  image: string;
  secondaryImage: string;
  basePrice: number;
  calloutFee: number;
  duration: string;
  availability: AvailabilityWindow;
  nextWindow: string;
  urgentSlot: boolean;
  rating: number;
  reviewCount: number;
  warranty: string;
  sku: string;
  includedScope: string[];
  specs: Array<{ label: string; value: string }>;
  variants: ItemVariant[];
  recommendedProIds: string[];
  reviews: Review[];
}

export interface Pro {
  id: string;
  name: string;
  initials: string;
  role: string;
  trade: TradeCategory;
  licenseNumber: string;
  yearsExperience: number;
  completedJobs: number;
  hourlyRate: number;
  calloutFee: number;
  rating: number;
  reviewCount: number;
  nextVisitWindow: string;
  urgentAvailable: boolean;
  neighborhoods: string;
  bio: string;
  specialties: string[];
  avatarTone: 'olive' | 'amber' | 'stone' | 'plum';
  reviews: Review[];
}

export interface BookingBagItem {
  key: string;
  itemId: string;
  title: string;
  trade: TradeCategory;
  kind: CatalogKind;
  image: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  calloutFee: number;
  quantity: number;
  proId: string;
  proName: string;
  visitWindow: string;
}

export interface BookingCustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  unit: string;
  postalCode: string;
  accessNotes: string;
  paymentMethod: 'completion' | 'card';
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  status: BookingStepStatus;
  etaText: string;
  visitWindow: string;
  proId: string;
  proName: string;
  proRole: string;
  proLicense: string;
  items: BookingBagItem[];
  subtotal: number;
  calloutFee: number;
  discount: number;
  tax: number;
  total: number;
  customer: BookingCustomerDetails;
  timelineNotes: Record<BookingStepStatus, string>;
}

export interface ProMessage {
  id: string;
  sender: 'homeowner' | 'pro';
  text: string;
  timestamp: string;
}

export type ActiveView =
  | { type: 'home' }
  | { type: 'services' }
  | { type: 'materials' }
  | { type: 'item'; itemId: string }
  | { type: 'pros'; selectedProId?: string }
  | { type: 'checkout' }
  | { type: 'track'; bookingId?: string };
