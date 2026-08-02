import { articles, categories, members, monks, products, sellers, temples } from "@/lib/mock-data/products";
import type { ArticleRecord, MemberRecord, SellerRecord } from "@/types";

export interface AdminSectionSummary {
  label: string;
  value: number;
  hint: string;
}

export const adminSummaries: AdminSectionSummary[] = [
  { label: "Products", value: products.length, hint: "Catalog items" },
  { label: "Certificates", value: products.filter((item) => item.status === "Certified").length, hint: "Authenticated" },
  { label: "Categories", value: categories.length, hint: "Taxonomies" },
  { label: "Temples", value: temples.length, hint: "Origins" },
  { label: "Monks", value: monks.length, hint: "Masters" },
  { label: "Articles", value: articles.length, hint: "Published" },
  { label: "Members", value: members.length, hint: "Accounts" },
  { label: "Sellers", value: sellers.length, hint: "Partners" },
];

export const adminNavItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/certificates", label: "Certificates" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/temples", label: "Temples" },
  { href: "/admin/monks", label: "Monks" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/members", label: "Members" },
];

export function getAdminContent() {
  return {
    products,
    categories,
    temples,
    monks,
    articles,
    members,
    sellers,
  };
}
