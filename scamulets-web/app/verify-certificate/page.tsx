"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { SiteNav } from "@/components/site-nav";
import { CertificateCard } from "@/components/verification/certificate-card";
import { NotFoundCard } from "@/components/verification/not-found-card";
import { VerificationSearchForm } from "@/components/verification/verification-search-form";
import { searchSupabaseVerification } from "@/lib/services/supabase-data-service";

export default function VerifyCertificatePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("certificate");
  const [hasSearched, setHasSearched] = useState(false);

  const [record, setRecord] = useState<Awaited<ReturnType<typeof searchSupabaseVerification>>>(null);

  useEffect(() => {
    let isActive = true;

    async function loadRecord() {
      if (!searchTerm) {
        setRecord(null);
        return;
      }

      const nextRecord = await searchSupabaseVerification(searchTerm);

      if (isActive) {
        setRecord(nextRecord);
      }
    }

    loadRecord();

    return () => {
      isActive = false;
    };
  }, [searchTerm]);

  function handleSearch(query: string, type: string) {
    setSearchTerm(query);
    setSearchType(type);
    setHasSearched(true);
  }

  const showResult = hasSearched && searchTerm;

  return (
    <div className="min-h-screen text-[#f7f0de]">
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteNav />

        <main className="mt-6 space-y-6">
          <section className="rounded-[2rem] border border-[#c9a227]/30 bg-[#050505]/90 p-8 shadow-[0_0_80px_rgba(0,0,0,0.45)] lg:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <SectionHeading
                  eyebrow="Verify Certificate"
                  title="ระบบตรวจสอบเอกสารรับรองอัญมณีระดับพรีเมียม"
                  description="ค้นหาข้อมูลด้วยหมายเลขรับรอง หมายเลขซีเรียล หรือรหัสสินค้า เพื่อยืนยันความถูกต้องของชิ้นงาน"
                />
              </div>
              <Link
                href="/"
                className="rounded-full border border-[#c9a227]/40 px-4 py-2 text-sm text-[#d4af37] transition hover:bg-[#c9a227]/10"
              >
                กลับสู่หน้าแรก
              </Link>
            </div>

            <div className="mt-8">
              <VerificationSearchForm
                onSearch={handleSearch}
                initialQuery={searchTerm}
                initialType={searchType}
              />
            </div>
          </section>

          <section className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#0e0e0e]/95 p-6 sm:p-8">
            {!showResult ? (
              <div className="rounded-[1.25rem] border border-[#c9a227]/20 bg-[#111111] p-6 text-sm leading-8 text-[#d9c79b]">
                <p className="text-[#d4af37]">คำแนะนำ</p>
                <p className="mt-2">
                  ค้นหาโดยใช้หมายเลขรับรอง เช่น SC-2026-001, หมายเลขซีเรียล เช่น SN-24001 หรือรหัสสินค้า เช่น AM-24001
                </p>
              </div>
            ) : record ? (
              <CertificateCard record={record} />
            ) : (
              <NotFoundCard query={searchTerm} />
            )}
          </section>
        </main>

        <footer id="contact" className="mt-6 rounded-[1.75rem] border border-[#c9a227]/30 bg-[#080808] px-6 py-8 text-sm text-[#d9c79b] sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">SC.AMULETS</p>
              <p className="mt-2 max-w-xl leading-7">
                ระบบการตรวจสอบเอกสารรับรองที่ออกแบบให้รองรับอนาคตของ API, ฐานข้อมูล และ QR / Blockchain Verification
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/" className="transition hover:text-[#d4af37]">
                หน้าแรก
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
