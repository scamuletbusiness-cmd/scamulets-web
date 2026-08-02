import { createDataRepository } from "@/lib/repositories/factory";

const repository = createDataRepository();

export function getProducts() {
  return repository.getProducts();
}

export function getProductById(id: string) {
  return repository.getProductById(id);
}

export function getProductByQuery(query: string) {
  return repository.getProductByQuery(query);
}

export function getCategories() {
  return repository.getCategories();
}

export function getTemples() {
  return repository.getTemples();
}

export function getMonks() {
  return repository.getMonks();
}

export function getCertificates() {
  return repository.getCertificates();
}

export function getMembers() {
  return repository.getMembers();
}

export function getSellers() {
  return repository.getSellers();
}

export function getArticles() {
  return repository.getArticles();
}

export function getVerificationRecord(query: string) {
  return repository.getVerificationRecord(query);
}

export function getAdminSummaries() {
  return repository.getAdminSummaries();
}

export function getAdminNavItems() {
  return repository.getAdminNavItems();
}
