import type {
  ArticleRecord,
  CertificateRecord,
  CertificateVerificationRecord,
  MemberRecord,
  ProductEntityData,
  SellerRecord,
} from "@/types";

export interface CategoryModel {
  id: string;
  name: string;
  description: string;
}

export interface TempleModel {
  id: string;
  name: string;
  province: string;
  description: string;
}

export interface MonkModel {
  id: string;
  name: string;
  temple: string;
  specialty: string;
}

export type ProductModel = ProductEntityData;
export type CertificateModel = CertificateRecord;
export type MemberModel = MemberRecord;
export type SellerModel = SellerRecord;
export type ArticleModel = ArticleRecord;
export type VerificationRecordModel = CertificateVerificationRecord;

export interface AdminSummaryModel {
  label: string;
  value: number;
  hint: string;
}

export interface AdminNavItemModel {
  href: string;
  label: string;
}

export type DataSource = "mock" | "postgres" | "supabase";
