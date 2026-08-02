import { MockDataRepository } from "@/lib/repositories/mock-data-repository";
import { getSupabaseServerClient } from "@/lib/supabase/client";
import type { CategoryModel, CertificateModel, MonkModel, ProductModel, TempleModel, VerificationRecordModel } from "@/lib/models";

const mockRepository = new MockDataRepository();

type ProductWriteInput = {
  id?: string;
  name?: string;
  description?: string;
  material?: string;
  year?: string;
  size?: string;
  weight?: string;
  price?: string;
  status?: string;
  qrCodePlaceholder?: string;
  certificateNumber?: string;
  serialNumber?: string;
  productCode?: string;
  temple?: string;
  monk?: string;
  category?: string;
  images?: string[];
  certificateImages?: string[];
  ownerName?: string;
  issueDate?: string;
};

type ProductUploadOptions = {
  imageFiles?: File[];
  certificateFiles?: File[];
};

function fallbackProducts() {
  return mockRepository.getProducts();
}

function fallbackCategories() {
  return mockRepository.getCategories();
}

function fallbackTemples() {
  return mockRepository.getTemples();
}

function fallbackMasters() {
  return mockRepository.getMonks();
}

function fallbackCertificates() {
  return mockRepository.getCertificates();
}

function getStringValue(value: unknown) {
  return String(value ?? "");
}

function mapProductRow(row: Record<string, unknown>): ProductModel {
  const temples = row.temples as { name?: unknown } | null | undefined;
  const masters = row.masters as { name?: unknown } | null | undefined;
  const categories = row.categories as { name?: unknown } | null | undefined;
  const certificates = row.certificates as { certificate_number?: unknown; serial_number?: unknown; product_code?: unknown } | null | undefined;

  return {
    id: String(row.id ?? ""),
    certificateNumber: getStringValue(certificates?.certificate_number ?? row.certificate_number ?? ""),
    serialNumber: getStringValue(certificates?.serial_number ?? row.serial_number ?? ""),
    productCode: getStringValue(certificates?.product_code ?? row.product_code ?? ""),
    name: getStringValue(row.name ?? ""),
    description: getStringValue(row.description ?? ""),
    temple: getStringValue(temples?.name ?? ""),
    monk: getStringValue(masters?.name ?? ""),
    category: getStringValue(categories?.name ?? ""),
    material: getStringValue(row.material ?? ""),
    year: getStringValue(row.year ?? ""),
    size: getStringValue(row.size ?? ""),
    weight: getStringValue(row.weight ?? ""),
    price: getStringValue(row.price ?? ""),
    status: (getStringValue(row.status ?? "Certified") as ProductModel["status"]),
    images: Array.isArray(row.images) ? row.images.map((item) => getStringValue(item)) : [],
    certificateImages: Array.isArray(row.certificate_images) ? row.certificate_images.map((item) => getStringValue(item)) : [],
    qrCodePlaceholder: getStringValue(row.qr_code_placeholder ?? ""),
    createdAt: getStringValue(row.created_at ?? ""),
    updatedAt: getStringValue(row.updated_at ?? ""),
  };
}

async function ensureStorageBucket(supabase: NonNullable<ReturnType<typeof getSupabaseServerClient>>, bucketName: string) {
  const { error } = await supabase.storage.getBucket(bucketName);
  if (error) {
    const created = await supabase.storage.createBucket(bucketName, { public: true });
    if (created.error) {
      throw created.error;
    }
  }
}

async function uploadFilesToBucket(supabase: NonNullable<ReturnType<typeof getSupabaseServerClient>>, bucketName: string, files: File[]) {
  await ensureStorageBucket(supabase, bucketName);

  const urls: string[] = [];

  for (const file of files) {
    const extension = file.name.split(".").pop() ?? "bin";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
    const { error } = await supabase.storage.from(bucketName).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "application/octet-stream",
    });

    if (!error) {
      const { data } = supabase.storage.from(bucketName).getPublicUrl(path);
      urls.push(data.publicUrl);
    }
  }

  return urls;
}

async function ensureCategoryId(supabase: NonNullable<ReturnType<typeof getSupabaseServerClient>>, name: string) {
  const trimmed = name.trim();
  if (!trimmed) {
    return null;
  }

  const { data: existing, error: lookupError } = await supabase.from("categories").select("id").eq("name", trimmed).maybeSingle();

  if (!lookupError && existing?.id) {
    return existing.id;
  }

  const { data: inserted, error: insertError } = await supabase.from("categories").insert({ name: trimmed, description: `Auto-created for ${trimmed}` }).select("id").maybeSingle();

  if (!insertError && inserted?.id) {
    return inserted.id;
  }

  return null;
}

async function ensureTempleId(supabase: NonNullable<ReturnType<typeof getSupabaseServerClient>>, name: string) {
  const trimmed = name.trim();
  if (!trimmed) {
    return null;
  }

  const { data: existing, error: lookupError } = await supabase.from("temples").select("id").eq("name", trimmed).maybeSingle();

  if (!lookupError && existing?.id) {
    return existing.id;
  }

  const { data: inserted, error: insertError } = await supabase.from("temples").insert({ name: trimmed, province: "TBD", description: `Auto-created for ${trimmed}` }).select("id").maybeSingle();

  if (!insertError && inserted?.id) {
    return inserted.id;
  }

  return null;
}

async function ensureMasterId(supabase: NonNullable<ReturnType<typeof getSupabaseServerClient>>, name: string, templeId: string | null) {
  const trimmed = name.trim();
  if (!trimmed) {
    return null;
  }

  const { data: existing, error: lookupError } = await supabase.from("masters").select("id").eq("name", trimmed).maybeSingle();

  if (!lookupError && existing?.id) {
    return existing.id;
  }

  const { data: inserted, error: insertError } = await supabase.from("masters").insert({ name: trimmed, temple_id: templeId, specialty: "Certified artisan" }).select("id").maybeSingle();

  if (!insertError && inserted?.id) {
    return inserted.id;
  }

  return null;
}

async function ensureCertificateId(supabase: NonNullable<ReturnType<typeof getSupabaseServerClient>>, input: ProductWriteInput) {
  const certificateNumber = input.certificateNumber?.trim() || `SC-${Date.now()}`;
  const serialNumber = input.serialNumber?.trim() || `SN-${Date.now()}`;
  const productCode = input.productCode?.trim() || `AM-${Date.now()}`;
  const ownerName = input.ownerName?.trim() || input.name?.trim() || "SC.AMULETS";
  const issuedAt = input.issueDate?.trim() || new Date().toISOString().slice(0, 10);

  const { data: existing, error: lookupError } = await supabase.from("certificates").select("id").eq("certificate_number", certificateNumber).maybeSingle();

  if (!lookupError && existing?.id) {
    const { data: updated, error: updateError } = await supabase.from("certificates").update({ serial_number: serialNumber, product_code: productCode, owner_name: ownerName, status: "Active", issued_at: issuedAt }).eq("id", existing.id).select("id").maybeSingle();
    if (!updateError && updated?.id) {
      return updated.id;
    }

    return existing.id;
  }

  const { data: inserted, error: insertError } = await supabase.from("certificates").insert({ certificate_number: certificateNumber, serial_number: serialNumber, product_code: productCode, owner_name: ownerName, status: "Active", issued_at: issuedAt }).select("id").maybeSingle();

  if (!insertError && inserted?.id) {
    return inserted.id;
  }

  return null;
}

export async function saveSupabaseProduct(input: ProductWriteInput, options?: ProductUploadOptions) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return { success: false, fallback: true };
  }

  try {
    const imageUrls = options?.imageFiles?.length ? await uploadFilesToBucket(supabase, "product-images", options.imageFiles) : [];
    const certificateUrls = options?.certificateFiles?.length ? await uploadFilesToBucket(supabase, "certificate-images", options.certificateFiles) : [];

    const combinedImages = [...(input.images ?? []), ...imageUrls];
    const combinedCertificateImages = [...(input.certificateImages ?? []), ...certificateUrls];

    const categoryId = await ensureCategoryId(supabase, input.category ?? "");
    const templeId = await ensureTempleId(supabase, input.temple ?? "");
    const masterId = await ensureMasterId(supabase, input.monk ?? "", templeId);
    const certificateId = await ensureCertificateId(supabase, input);

    const payload = {
      name: input.name ?? "",
      description: input.description ?? "",
      category_id: categoryId,
      temple_id: templeId,
      master_id: masterId,
      certificate_id: certificateId,
      material: input.material ?? "",
      year: input.year ?? "",
      size: input.size ?? "",
      weight: input.weight ?? "",
      price: input.price ?? "",
      status: input.status ?? "Certified",
      images: combinedImages,
      certificate_images: combinedCertificateImages,
      qr_code_placeholder: input.qrCodePlaceholder ?? "",
    };

    if (input.id) {
      const { error } = await supabase.from("products").update(payload).eq("id", input.id);
      if (error) {
        throw error;
      }
      return { success: true, id: input.id };
    }

    const { data, error } = await supabase.from("products").insert(payload).select("id").maybeSingle();
    if (error) {
      throw error;
    }

    return { success: true, id: data?.id ?? null };
  } catch {
    return { success: false, fallback: true };
  }
}

export async function deleteSupabaseProduct(id: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase || !id) {
    return { success: false, fallback: true };
  }

  try {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      throw error;
    }
    return { success: true };
  } catch {
    return { success: false, fallback: true };
  }
}

export async function listSupabaseProducts() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackProducts();
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select(`*, categories(name), temples(name), masters(name), certificates(certificate_number, serial_number, product_code)`)
      .order("created_at", { ascending: false });

    if (error) {
      return fallbackProducts();
    }

    return (data ?? []).map(mapProductRow);
  } catch {
    return fallbackProducts();
  }
}

export async function getSupabaseProductById(id: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return mockRepository.getProductById(id);
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select(`*, categories(name), temples(name), masters(name), certificates(certificate_number, serial_number, product_code)`)
      .eq("id", id)
      .maybeSingle();

    if (error || !data) {
      return mockRepository.getProductById(id);
    }

    return mapProductRow(data);
  } catch {
    return mockRepository.getProductById(id);
  }
}

export async function searchSupabaseProducts(query: string) {
  const supabase = getSupabaseServerClient();
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }

  if (!supabase) {
    const match = mockRepository.getProductByQuery(normalizedQuery);
    return match ? [match] : [];
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select(`*, categories(name), temples(name), masters(name), certificates(certificate_number, serial_number, product_code)`)
      .or(`name.ilike.%${normalizedQuery}%,description.ilike.%${normalizedQuery}%`)
      .limit(5);

    if (error) {
      const match = mockRepository.getProductByQuery(normalizedQuery);
      return match ? [match] : [];
    }

    return (data ?? []).map(mapProductRow);
  } catch {
    const match = mockRepository.getProductByQuery(normalizedQuery);
    return match ? [match] : [];
  }
}

export async function listSupabaseCategories() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackCategories();
  }

  try {
    const { data, error } = await supabase.from("categories").select("*").order("name");

    if (error) {
      return fallbackCategories();
    }

    return (data ?? []) as CategoryModel[];
  } catch {
    return fallbackCategories();
  }
}

export async function listSupabaseTemples() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackTemples();
  }

  try {
    const { data, error } = await supabase.from("temples").select("*").order("name");

    if (error) {
      return fallbackTemples();
    }

    return (data ?? []) as TempleModel[];
  } catch {
    return fallbackTemples();
  }
}

export async function listSupabaseMasters() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackMasters();
  }

  try {
    const { data, error } = await supabase.from("masters").select("*, temples(name)").order("name");

    if (error) {
      return fallbackMasters();
    }

    return (data ?? []).map((row) => ({
      id: String(row.id ?? ""),
      name: String(row.name ?? ""),
      temple: String(row.temples?.name ?? ""),
      specialty: String(row.specialty ?? ""),
    })) as MonkModel[];
  } catch {
    return fallbackMasters();
  }
}

export async function listSupabaseCertificates() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackCertificates();
  }

  try {
    const { data, error } = await supabase.from("certificates").select("*").order("issued_at", { ascending: false });

    if (error) {
      return fallbackCertificates();
    }

    return (data ?? []).map((row) => ({
      id: String(row.id ?? ""),
      serialNumber: String(row.serial_number ?? ""),
      ownerName: String(row.owner_name ?? ""),
      issuedAt: String(row.issued_at ?? ""),
      status: (String(row.status ?? "Active") as CertificateModel["status"]),
    })) as CertificateModel[];
  } catch {
    return fallbackCertificates();
  }
}

export async function searchSupabaseVerification(query: string) {
  const supabase = getSupabaseServerClient();
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return null;
  }

  if (!supabase) {
    const product = mockRepository.getProductByQuery(normalizedQuery);

    if (!product) {
      return null;
    }

    return {
      id: product.id,
      certificateNumber: product.certificateNumber,
      serialNumber: product.serialNumber,
      productId: product.productCode,
      productName: product.name,
      temple: product.temple,
      monk: product.monk,
      category: product.category,
      issueDate: product.createdAt,
      authenticationStatus: product.status === "Certified" ? "Authenticated" : product.status === "Verified" ? "Verified" : "Pending",
      guaranteeStatus: product.status === "Certified" ? "Guaranteed" : "Pending Review",
      notes: product.description,
      imageUrl: product.images[0] ?? "/images/amulet-1.jpg",
      gallery: product.images,
    } satisfies VerificationRecordModel;
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select(`*, categories(name), temples(name), masters(name), certificates(certificate_number, serial_number, product_code)`)
      .or(`certificates.certificate_number.ilike.%${normalizedQuery}%,certificates.serial_number.ilike.%${normalizedQuery}%,certificates.product_code.ilike.%${normalizedQuery}%`)
      .maybeSingle();

    if (error || !data) {
      const product = mockRepository.getProductByQuery(normalizedQuery);

      if (!product) {
        return null;
      }

      return {
        id: product.id,
        certificateNumber: product.certificateNumber,
        serialNumber: product.serialNumber,
        productId: product.productCode,
        productName: product.name,
        temple: product.temple,
        monk: product.monk,
        category: product.category,
        issueDate: product.createdAt,
        authenticationStatus: product.status === "Certified" ? "Authenticated" : product.status === "Verified" ? "Verified" : "Pending",
        guaranteeStatus: product.status === "Certified" ? "Guaranteed" : "Pending Review",
        notes: product.description,
        imageUrl: product.images[0] ?? "/images/amulet-1.jpg",
        gallery: product.images,
      } satisfies VerificationRecordModel;
    }

    const product = mapProductRow(data);

    return {
      id: product.id,
      certificateNumber: product.certificateNumber,
      serialNumber: product.serialNumber,
      productId: product.productCode,
      productName: product.name,
      temple: product.temple,
      monk: product.monk,
      category: product.category,
      issueDate: product.createdAt,
      authenticationStatus: product.status === "Certified" ? "Authenticated" : product.status === "Verified" ? "Verified" : "Pending",
      guaranteeStatus: product.status === "Certified" ? "Guaranteed" : "Pending Review",
      notes: product.description,
      imageUrl: product.images[0] ?? "/images/amulet-1.jpg",
      gallery: product.images,
    } satisfies VerificationRecordModel;
  } catch {
    const product = mockRepository.getProductByQuery(normalizedQuery);

    if (!product) {
      return null;
    }

    return {
      id: product.id,
      certificateNumber: product.certificateNumber,
      serialNumber: product.serialNumber,
      productId: product.productCode,
      productName: product.name,
      temple: product.temple,
      monk: product.monk,
      category: product.category,
      issueDate: product.createdAt,
      authenticationStatus: product.status === "Certified" ? "Authenticated" : product.status === "Verified" ? "Verified" : "Pending",
      guaranteeStatus: product.status === "Certified" ? "Guaranteed" : "Pending Review",
      notes: product.description,
      imageUrl: product.images[0] ?? "/images/amulet-1.jpg",
      gallery: product.images,
    } satisfies VerificationRecordModel;
  }
}
