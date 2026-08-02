type NotFoundCardProps = {
  query: string;
};

export function NotFoundCard({ query }: NotFoundCardProps) {
  return (
    <div className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#050505]/95 p-8 text-center shadow-[0_0_40px_rgba(201,162,39,0.14)]">
      <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Certificate Not Found</p>
      <h2 className="mt-4 text-3xl font-semibold text-white">ไม่พบข้อมูลรับรองที่ตรงกับคำค้นนี้</h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#d9c79b]">
        คำค้น <span className="font-semibold text-[#f7f0de]">{query}</span> ไม่ตรงกับข้อมูลรับรองในระบบ ณ ตอนนี้
        กรุณาตรวจสอบตัวเลขอีกครั้งหรือติดต่อฝ่ายผู้ดูแลเพื่อขอความช่วยเหลือ
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
        <div className="rounded-full border border-[#c9a227]/30 bg-[#111111] px-4 py-3 text-[#f7f0de]">
          ตรวจสอบหมายเลขรับรอง
        </div>
        <div className="rounded-full border border-[#c9a227]/30 bg-[#111111] px-4 py-3 text-[#f7f0de]">
          ตรวจสอบหมายเลขซีเรียล
        </div>
        <div className="rounded-full border border-[#c9a227]/30 bg-[#111111] px-4 py-3 text-[#f7f0de]">
          ตรวจสอบรหัสสินค้า
        </div>
      </div>
    </div>
  );
}
