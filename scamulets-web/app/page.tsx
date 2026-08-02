import { HeroBanner } from "@/components/hero-banner";
import { SectionHeading } from "@/components/section-heading";
import { SiteNav } from "@/components/site-nav";
import { customerReviews, latestArticles, searchTypes, trustPoints } from "@/lib/content";
import { listSupabaseProducts } from "@/lib/services/supabase-data-service";

export default async function Home() {
  const featuredProducts = (await listSupabaseProducts()).slice(0, 3);
  return (
    <div className="min-h-screen text-[#f7f0de]">
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteNav />

        <main className="mt-6 space-y-6">
          <HeroBanner />

          <section id="certificates" className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#0e0e0e]/95 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <SectionHeading
                  eyebrow="ค้นหาหมายเลขรับรอง"
                  title="ตรวจสอบความแท้ด้วยการยืนยันข้อมูลที่เป็นส่วนตัวและปลอดภัย"
                  description="ป้อนหมายเลขอ้างอิงเพื่อเข้าถึงเอกสารรับรอง ข้อมูลประวัติ และคำแนะนำจากผู้เชี่ยวชาญ"
                />
              </div>
              <div className="flex w-full max-w-xl flex-col gap-3 rounded-[1.25rem] border border-[#c9a227]/30 bg-black/50 p-3 sm:flex-row">
                <select className="rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-sm text-[#f7f0de] outline-none">
                  {searchTypes.map((type) => (
                    <option key={type.value} value={type.value} className="bg-[#111111] text-[#f7f0de]">
                      {type.label}
                    </option>
                  ))}
                </select>
                <input
                  aria-label="หมายเลขรับรอง"
                  placeholder="กรอกเลขรับรอง"
                  className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-sm text-[#f7f0de] outline-none ring-0 placeholder:text-[#8b825d]"
                />
                <button className="rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#170f04] transition hover:bg-[#f1c96a]">
                  ค้นหา
                </button>
              </div>
            </div>
          </section>

          <section id="collection" className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#050505]/90 p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="อัญมณีเด่น"
                title="คอลเลกชันที่สะท้อนพลังแห่งอำนาจ ความเป็นมงคล และความหรูหรา"
              />
              <a href="#" className="text-sm text-[#d4af37] transition hover:text-[#f1c96a]">
                ดูชิ้นงานทั้งหมด
              </a>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {featuredProducts.map((product) => (
                <article key={product.id} className="rounded-[1.5rem] border border-[#c9a227]/20 bg-[#111111] p-5 transition hover:-translate-y-1 hover:border-[#d4af37]/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a227]/40 bg-[#1f180e] text-sm font-semibold text-[#d4af37]">
                    {product.name.charAt(0)}
                  </div>
                  <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#d4af37]">
                    {product.category || "Premium Collection"}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#d9c79b]">{product.description}</p>
                  <a href="/verify-certificate" className="mt-5 inline-flex text-sm font-medium text-[#f1c96a] transition hover:text-[#ffe082]">
                    ค้นหาชิ้นงานนี้ →
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section id="trust" className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#0a0a0a] p-6 sm:p-8">
            <SectionHeading
              eyebrow="ความเชื่อมั่นและการรับประกัน"
              title="ประสบการณ์การคัดเลือกอัญมณีที่ปลอดภัยและน่าเชื่อถือ"
              description="เราจัดเตรียมคัดกรองข้อมูลที่โปร่งใสและบริการที่สมกับคุณค่าของชิ้นงานทุกชิ้น"
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {trustPoints.map((point) => (
                <div key={point.id} className="rounded-[1.25rem] border border-[#c9a227]/20 bg-[#111111] p-5">
                  <p className="text-lg font-semibold text-white">{point.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[#d9c79b]">{point.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="journal" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#0d0d0d] p-6 sm:p-8">
              <SectionHeading
                eyebrow="บทความล่าสุด"
                title="แหล่งความรู้ที่เชื่อมโยงประเพณีและความหรูหราในยุคปัจจุบัน"
                description="สำรวจเรื่องราวที่เชื่อมโยงความหมายลึกซึ้งของอัญมณีเข้ากับการออกแบบและวิถีชีวิตที่สง่างาม"
              />
            </div>
            <div className="grid gap-4">
              {latestArticles.map((article) => (
                <article key={article.id} className="rounded-[1.25rem] border border-[#c9a227]/20 bg-[#111111] p-5 transition hover:border-[#d4af37]/40">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">{article.category}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{article.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#d9c79b]">{article.excerpt}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[1.75rem] border border-[#c9a227]/30 bg-[#050505]/90 p-6 sm:p-8">
            <SectionHeading
              eyebrow="รีวิวจากลูกค้า"
              title="เหตุผลที่ลูกค้าคิดว่า SC.AMULETS เป็นตัวเลือกระดับพรีเมียม"
              description="ความคงทนของคุณภาพและความอบอุ่นจากบริการที่มอบให้สร้างความไว้วางใจอย่างต่อเนื่อง"
              align="center"
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {customerReviews.map((review) => (
                <blockquote key={review.id} className="rounded-[1.25rem] border border-[#c9a227]/20 bg-[#111111] p-5">
                  <p className="text-sm leading-7 text-[#d9c79b]">“{review.quote}”</p>
                  <footer className="mt-4">
                    <p className="font-semibold text-white">{review.name}</p>
                    <p className="text-sm text-[#d4af37]">{review.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        </main>

        <footer id="contact" className="mt-6 rounded-[1.75rem] border border-[#c9a227]/30 bg-[#080808] px-6 py-8 text-sm text-[#d9c79b] sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">SC.AMULETS</p>
              <p className="mt-2 max-w-xl leading-7">
                อัญมณีระดับพรีเมียมและบริการรับรองแบบส่วนตัวสำหรับผู้ที่ให้คุณค่าแก่ความปลอดภัยและความงามที่ยั่งยืน
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="transition hover:text-[#d4af37]">
                Instagram
              </a>
              <a href="#" className="transition hover:text-[#d4af37]">
                ผู้ดูแลส่วนตัว
              </a>
              <a href="#" className="transition hover:text-[#d4af37]">
                hello@scamulets.com
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
