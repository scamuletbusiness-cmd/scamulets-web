"use server";

import { createProductAction, generateCertificateAction, saveProductAction } from "@/lib/services/admin-actions";

export const saveProduct = saveProductAction;
export const createProduct = createProductAction;
export const generateCertificate = generateCertificateAction;
