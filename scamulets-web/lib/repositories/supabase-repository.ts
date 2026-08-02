import type { DataRepository } from "@/lib/repositories/types";

export class SupabaseRepository implements DataRepository {
  getProducts() {
    return [];
  }

  getProductById() {
    return null;
  }

  getProductByQuery() {
    return null;
  }

  getCategories() {
    return [];
  }

  getTemples() {
    return [];
  }

  getMonks() {
    return [];
  }

  getCertificates() {
    return [];
  }

  getMembers() {
    return [];
  }

  getSellers() {
    return [];
  }

  getArticles() {
    return [];
  }

  getVerificationRecord() {
    return null;
  }

  getAdminSummaries() {
    return [];
  }

  getAdminNavItems() {
    return [];
  }
}
