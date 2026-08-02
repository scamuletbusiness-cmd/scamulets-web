import { heroHighlights } from "@/lib/content";

export function HeroBanner() {
  return (
    <section className="grid gap-8 rounded-[2rem] border border-[#c9a227]/30 bg-[#050505]/90 p-8 shadow-[0_0_80px_rgba(0,0,0,0.45)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
      <div className="flex flex-col justify-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">
          คุ้มครองด้วยพลังและความหรูหรา
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          อัญมณีศักดิ์สิทธิ์สำหรับผู้ที่คงคุณค่าและมองหาความหมายในทุกช่วงชีวิต
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#d9c79b]">
          SC.AMULETS คัดสรรชิ้นงานจากภูมิปัญญาและความงามแบบล้ำค่า เพื่อส่งมอบพลังแห่งความปลอดภัย ความสำเร็จ และความสง่างามที่ยั่งยืน
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#collection"
            className="rounded-full bg-[#d4af37] px-6 py-3 font-medium text-[#150f04] transition hover:bg-[#f1c96a]"
          >
            สำรวจคอลเลกชัน
          </a>
          <a
            href="#certificates"
            className="rounded-full border border-[#c9a227]/50 px-6 py-3 font-medium text-[#f7f0de] transition hover:bg-[#c9a227]/10"
          >
            ตรวจสอบเลขรับรอง
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#d9c79b]">
          {heroHighlights.map((item) => (
            <div key={item.label}>
              <p className="text-2xl font-semibold text-white">{item.value}</p>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-[#c9a227]/30 bg-gradient-to-br from-[#17120a] via-[#0d0d0d] to-[#241d08] p-6">
        <div className="rounded-[1.25rem] border border-[#c9a227]/20 bg-black/40 p-5">
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">
            ตัวอย่างคอลเลกชันระดับสูง
          </p>
          <div className="mt-6 space-y-4">
            {[
              "ตราอธิษฐานแห่งความรุ่งเรือง",
              "เคสทองแดงประณีตด้วยฝีมือ",
              "ประวัติและสายผ้าแห่งความศักดิ์สิทธิ์",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="h-2.5 w-2.5 rounded-full bg-[#d4af37]" />
                <span className="text-sm text-[#f7f0de]">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#c9a227]/30 bg-[#111111] p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">คำแนะนำจากนักสะสม</p>
            <p className="mt-2 text-sm leading-7 text-[#d9c79b]">
              “ทุกชิ้นงานจะมาพร้อมหนังสือรับรองและประสบการณ์ที่สมกับคุณค่าของสายสัมพันธ์”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
