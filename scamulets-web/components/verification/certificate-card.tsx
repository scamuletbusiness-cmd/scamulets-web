import type { CertificateVerificationRecord } from "@/types";

type CertificateCardProps = {
  record: CertificateVerificationRecord;
};

export function CertificateCard({ record }: CertificateCardProps) {
  const detailItems = [
    { label: "หมายเลขรับรอง", value: record.certificateNumber },
    { label: "หมายเลขซีเรียล", value: record.serialNumber },
    { label: "รหัสสินค้า", value: record.productId },
    { label: "ชื่อสินค้า", value: record.productName },
    { label: "วัด", value: record.temple },
    { label: "พระ", value: record.monk },
    { label: "หมวดหมู่", value: record.category },
    { label: "วันที่ออก", value: record.issueDate },
  ];

  return (
    <div className="grid gap-6 rounded-[1.75rem] border border-[#c9a227]/30 bg-[#050505]/95 p-6 shadow-[0_0_40px_rgba(201,162,39,0.16)] lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[1.25rem] border border-[#c9a227]/20 bg-[#111111] p-4">
        <div className="aspect-[4/5] overflow-hidden rounded-[1rem] border border-[#c9a227]/20 bg-[#1b1407]">
          <img
            src={record.imageUrl}
            alt={record.productName}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {record.gallery.map((image, index) => (
            <div key={`${record.id}-${index}`} className="aspect-square overflow-hidden rounded-[0.75rem] border border-[#c9a227]/20">
              <img src={image} alt={`${record.productName} gallery ${index + 1}`} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">สถานะการตรวจสอบ</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{record.productName}</h2>
          <p className="mt-3 text-sm leading-7 text-[#d9c79b]">{record.notes}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1rem] border border-[#c9a227]/20 bg-[#111111] p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">สถานะการยืนยัน</p>
            <p className="mt-2 text-lg font-semibold text-white">{record.authenticationStatus}</p>
          </div>
          <div className="rounded-[1rem] border border-[#c9a227]/20 bg-[#111111] p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">สถานะการรับประกัน</p>
            <p className="mt-2 text-lg font-semibold text-white">{record.guaranteeStatus}</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {detailItems.map((item) => (
            <div key={item.label} className="rounded-[1rem] border border-[#c9a227]/20 bg-[#111111] p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">{item.label}</p>
              <p className="mt-2 text-sm text-[#f7f0de]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
