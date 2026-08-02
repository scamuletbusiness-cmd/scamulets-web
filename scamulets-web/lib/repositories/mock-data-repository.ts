import { adminNavItems, adminSummaries } from "@/lib/mock-data/admin";
import { articles, categories, certificates, members, monks, products, sellers, temples, findProductByQuery, mapProductToVerificationRecord } from "@/lib/mock-data/products";
import type { DataRepository } from "@/lib/repositories/types";

export class MockDataRepository implements DataRepository {
  getProducts() {
    return products;
  }

  getProductById(id: string) {
    return products.find((product) => product.id === id) ?? null;
  }

  getProductByQuery(query: string) {
    return findProductByQuery(query) ?? null;
  }

  getCategories() {
    return categories;
  }

  getTemples() {
    return temples;
  }

  getMonks() {
    return monks;
  }

  getCertificates() {
    return certificates;
  }

  getMembers() {
    return members;
  }

  getSellers() {
    return sellers;
  }

  getArticles() {
    return articles;
  }

  getVerificationRecord(query: string) {
    const product = this.getProductByQuery(query);

    if (!product) {
      return null;
    }

    return mapProductToVerificationRecord(product);
  }

  getAdminSummaries() {
    return adminSummaries;
  }

  getAdminNavItems() {
    return adminNavItems;
  }
}
