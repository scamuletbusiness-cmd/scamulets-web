"use client";

import { useState } from "react";
import type { ProductEntity } from "@/lib/mock-data/products";
import { generateCertificate, saveProduct } from "@/app/admin/products/actions";

type ProductFormProps = {
  initialValues?: Partial<ProductEntity>;
  onSubmit?: (values: ProductEntity) => void;
};

const initialState: ProductEntity = {
  id: "",
  certificateNumber: "",
  serialNumber: "",
  productCode: "",
  name: "",
  description: "",
  temple: "",
  monk: "",
  category: "",
  material: "",
  year: "",
  size: "",
  weight: "",
  price: "",
  status: "Certified",
  images: ["/images/amulet-1.jpg"],
  certificateImages: ["/images/amulet-1.jpg"],
  qrCodePlaceholder: "",
  createdAt: new Date().toISOString().slice(0, 10),
  updatedAt: new Date().toISOString().slice(0, 10),
};

export function ProductForm({ initialValues, onSubmit }: ProductFormProps) {
  const [form, setForm] = useState<ProductEntity>({ ...initialState, ...initialValues });

  function handleFieldChange(field: keyof ProductEntity, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submitProduct(formData: FormData) {
    await saveProduct(formData);
    onSubmit?.(form);
  }

  return (
    <form action={submitProduct} className="rounded-[1.5rem] border border-[#c9a227]/30 bg-[#050505]/95 p-6">
      <input type="hidden" name="id" value={form.id} />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Product Name</span>
          <input
            name="name"
            value={form.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Certificate Number</span>
          <input
            name="certificateNumber"
            value={form.certificateNumber}
            onChange={(event) => handleFieldChange("certificateNumber", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Serial Number</span>
          <input
            name="serialNumber"
            value={form.serialNumber}
            onChange={(event) => handleFieldChange("serialNumber", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Product Code</span>
          <input
            name="productCode"
            value={form.productCode}
            onChange={(event) => handleFieldChange("productCode", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b] md:col-span-2">
          <span className="mb-2 block text-[#d4af37]">Description</span>
          <textarea
            name="description"
            value={form.description}
            onChange={(event) => handleFieldChange("description", event.target.value)}
            rows={4}
            className="w-full rounded-[1rem] border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Temple</span>
          <input
            name="temple"
            value={form.temple}
            onChange={(event) => handleFieldChange("temple", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Monk</span>
          <input
            name="monk"
            value={form.monk}
            onChange={(event) => handleFieldChange("monk", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Category</span>
          <input
            name="category"
            value={form.category}
            onChange={(event) => handleFieldChange("category", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Material</span>
          <input
            name="material"
            value={form.material}
            onChange={(event) => handleFieldChange("material", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Year</span>
          <input
            name="year"
            value={form.year}
            onChange={(event) => handleFieldChange("year", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Size</span>
          <input
            name="size"
            value={form.size}
            onChange={(event) => handleFieldChange("size", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Weight</span>
          <input
            name="weight"
            value={form.weight}
            onChange={(event) => handleFieldChange("weight", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Price</span>
          <input
            name="price"
            value={form.price}
            onChange={(event) => handleFieldChange("price", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">Status</span>
          <select
            name="status"
            value={form.status}
            onChange={(event) => handleFieldChange("status", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          >
            <option value="Certified">Certified</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
          </select>
        </label>
        <label className="text-sm text-[#d9c79b]">
          <span className="mb-2 block text-[#d4af37]">QR Placeholder</span>
          <input
            name="qr_code_placeholder"
            value={form.qrCodePlaceholder}
            onChange={(event) => handleFieldChange("qrCodePlaceholder", event.target.value)}
            className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b] md:col-span-2">
          <span className="mb-2 block text-[#d4af37]">Product Images</span>
          <input
            type="file"
            name="productImages"
            multiple
            accept="image/*"
            className="w-full rounded-[1rem] border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
        <label className="text-sm text-[#d9c79b] md:col-span-2">
          <span className="mb-2 block text-[#d4af37]">Certificate Images</span>
          <input
            type="file"
            name="certificateImages"
            multiple
            accept="image/*"
            className="w-full rounded-[1rem] border border-white/10 bg-[#111111] px-4 py-3 text-[#f7f0de] outline-none"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#170f04] transition hover:bg-[#f1c96a]">
          Save Product
        </button>
        <button
          type="submit"
          formAction={async (formData: FormData) => {
            await generateCertificate(formData);
          }}
          className="rounded-full border border-[#c9a227]/30 px-5 py-3 text-sm text-[#f7f0de] transition hover:bg-[#c9a227]/10"
        >
          Generate Certificate
        </button>
        <a href="/admin/products" className="rounded-full border border-[#c9a227]/30 px-5 py-3 text-sm text-[#f7f0de] transition hover:bg-[#c9a227]/10">
          Cancel
        </a>
      </div>
    </form>
  );
}
