export interface AmuletItem {
  id: string;
  title: string;
  description: string;
  accent: string;
  category: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
}

export interface TrustPoint {
  id: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export interface ProductRecord {
  id: string;
  name: string;
  certificateId: string;
  monkName: string;
  templeName: string;
  category: string;
  status: "Certified" | "Pending" | "Verified";
}

export interface ProductEntityData {
  id: string;
  certificateNumber: string;
  serialNumber: string;
  productCode: string;
  name: string;
  description: string;
  temple: string;
  monk: string;
  category: string;
  material: string;
  year: string;
  size: string;
  weight: string;
  price: string;
  status: "Certified" | "Pending" | "Verified";
  images: string[];
  certificateImages: string[];
  qrCodePlaceholder: string;
  createdAt: string;
  updatedAt: string;
}

export interface CertificateRecord {
  id: string;
  serialNumber: string;
  ownerName: string;
  issuedAt: string;
  status: "Active" | "Review" | "Expired";
}

export interface MemberRecord {
  id: string;
  email: string;
  role: "Member" | "Seller" | "Admin";
  createdAt: string;
}

export interface SellerRecord {
  id: string;
  name: string;
  specialties: string[];
  rating: number;
}

export interface ArticleRecord {
  id: string;
  title: string;
  author: string;
  publishedAt: string;
  category: string;
}

export interface QrCodeRecord {
  id: string;
  productId: string;
  code: string;
  issuedAt: string;
}

export interface CertificateVerificationRecord {
  id: string;
  certificateNumber: string;
  serialNumber: string;
  productId: string;
  productName: string;
  temple: string;
  monk: string;
  category: string;
  issueDate: string;
  authenticationStatus: string;
  guaranteeStatus: string;
  notes: string;
  imageUrl: string;
  gallery: string[];
}
