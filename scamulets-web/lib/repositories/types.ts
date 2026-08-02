import type {
  AdminNavItemModel,
  AdminSummaryModel,
  ArticleModel,
  CategoryModel,
  CertificateModel,
  MemberModel,
  MonkModel,
  ProductModel,
  SellerModel,
  TempleModel,
  VerificationRecordModel,
} from "@/lib/models";

export interface DataRepository {
  getProducts(): ProductModel[];
  getProductById(id: string): ProductModel | null;
  getProductByQuery(query: string): ProductModel | null;
  getCategories(): CategoryModel[];
  getTemples(): TempleModel[];
  getMonks(): MonkModel[];
  getCertificates(): CertificateModel[];
  getMembers(): MemberModel[];
  getSellers(): SellerModel[];
  getArticles(): ArticleModel[];
  getVerificationRecord(query: string): VerificationRecordModel | null;
  getAdminSummaries(): AdminSummaryModel[];
  getAdminNavItems(): AdminNavItemModel[];
}
