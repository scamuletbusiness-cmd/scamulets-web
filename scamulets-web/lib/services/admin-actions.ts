"use server";

import { revalidatePath } from "next/cache";
import { saveSupabaseProduct, deleteSupabaseProduct } from "@/lib/services/supabase-data-service";
import { getSupabaseServerClient } from "@/lib/supabase/client";

function getFileEntries(formData: FormData, fieldName: string) {
  return Array.from(formData.getAll(fieldName)).filter((entry): entry is File => entry instanceof File);
}

function getStringValue(formData: FormData, fieldName: string) {
  return String(formData.get(fieldName) ?? "");
}

export async function saveProductAction(formData: FormData) {
  const imageFiles = getFileEntries(formData, "productImages");
  const certificateFiles = getFileEntries(formData, "certificateImages");

  const result = await saveSupabaseProduct(
    {
      id: getStringValue(formData, "id") || undefined,
      name: getStringValue(formData, "name"),
      description: getStringValue(formData, "description"),
      certificateNumber: getStringValue(formData, "certificateNumber"),
      serialNumber: getStringValue(formData, "serialNumber"),
      productCode: getStringValue(formData, "productCode"),
      temple: getStringValue(formData, "temple"),
      monk: getStringValue(formData, "monk"),
      category: getStringValue(formData, "category"),
      material: getStringValue(formData, "material"),
      year: getStringValue(formData, "year"),
      size: getStringValue(formData, "size"),
      weight: getStringValue(formData, "weight"),
      price: getStringValue(formData, "price"),
      status: getStringValue(formData, "status") || "Certified",
      qrCodePlaceholder: getStringValue(formData, "qr_code_placeholder"),
      ownerName: getStringValue(formData, "ownerName"),
      issueDate: getStringValue(formData, "issueDate"),
    },
    {
      imageFiles,
      certificateFiles,
    },
  );

  if (!result.success) {
    return { success: false, fallback: true };
  }

  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function createProductAction(formData: FormData) {
  return saveProductAction(formData);
}

export async function createCategoryAction(formData: FormData) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return { success: false, fallback: true };
  }

  const { error } = await supabase.from("categories").insert({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  });

  if (error) {
    throw error;
  }

  revalidatePath("/admin/categories");
  return { success: true };
}

export async function createTempleAction(formData: FormData) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return { success: false, fallback: true };
  }

  const { error } = await supabase.from("temples").insert({
    name: String(formData.get("name") ?? ""),
    province: String(formData.get("province") ?? ""),
    description: String(formData.get("description") ?? ""),
  });

  if (error) {
    throw error;
  }

  revalidatePath("/admin/temples");
  return { success: true };
}

export async function createMasterAction(formData: FormData) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return { success: false, fallback: true };
  }

  const { error } = await supabase.from("masters").insert({
    name: String(formData.get("name") ?? ""),
    specialty: String(formData.get("specialty") ?? ""),
  });

  if (error) {
    throw error;
  }

  revalidatePath("/admin/monks");
  return { success: true };
}

export async function createCertificateAction(formData: FormData) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return { success: false, fallback: true };
  }

  const { error } = await supabase.from("certificates").insert({
    certificate_number: String(formData.get("certificate_number") ?? ""),
    serial_number: String(formData.get("serial_number") ?? ""),
    product_code: String(formData.get("product_code") ?? ""),
    owner_name: String(formData.get("owner_name") ?? ""),
    status: String(formData.get("status") ?? "Active"),
    issued_at: String(formData.get("issued_at") ?? ""),
  });

  if (error) {
    throw error;
  }

  revalidatePath("/admin/certificates");
  return { success: true };
}

export async function updateProductAction(formData: FormData) {
  return saveProductAction(formData);
}

export async function deleteProductAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const result = await deleteSupabaseProduct(id);

  if (!result.success) {
    return { success: false, fallback: true };
  }

  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function generateCertificateAction(formData: FormData) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return { success: false, fallback: true };
  }

  const certificateNumber = getStringValue(formData, "certificateNumber") || `SC-${Date.now()}`;
  const serialNumber = getStringValue(formData, "serialNumber") || `SN-${Date.now()}`;
  const productCode = getStringValue(formData, "productCode") || `AM-${Date.now()}`;
  const ownerName = getStringValue(formData, "ownerName") || getStringValue(formData, "name");
  const issuedAt = getStringValue(formData, "issueDate") || new Date().toISOString().slice(0, 10);

  const { error } = await supabase.from("certificates").insert({
    certificate_number: certificateNumber,
    serial_number: serialNumber,
    product_code: productCode,
    owner_name: ownerName,
    status: "Active",
    issued_at: issuedAt,
  });

  if (error) {
    throw error;
  }

  revalidatePath("/admin/certificates");
  return { success: true };
}

export async function updateCategoryAction(formData: FormData) {
  const supabase = getSupabaseServerClient();
  const id = String(formData.get("id") ?? "");

  if (!supabase || !id) {
    return { success: false, fallback: true };
  }

  const { error } = await supabase.from("categories").update({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  }).eq("id", id);

  if (error) {
    throw error;
  }

  revalidatePath("/admin/categories");
  return { success: true };
}

export async function deleteCategoryAction(formData: FormData) {
  const supabase = getSupabaseServerClient();
  const id = String(formData.get("id") ?? "");

  if (!supabase || !id) {
    return { success: false, fallback: true };
  }

  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    throw error;
  }

  revalidatePath("/admin/categories");
  return { success: true };
}
