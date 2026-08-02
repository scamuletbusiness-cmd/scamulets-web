import type { AmuletItem, ArticleItem, ReviewItem, TrustPoint } from "@/types";

export const navigationLinks = [
  { href: "#collection", label: "คอลเลกชัน" },
  { href: "#certificates", label: "ตรวจสอบรับรอง" },
  { href: "#journal", label: "บทความ" },
  { href: "#contact", label: "ติดต่อ" },
];

export const heroHighlights = [
  { value: "120+", label: "อัญมณีล้ำค่า" },
  { value: "24/7", label: "บริการปรึกษาส่วนตัว" },
  { value: "100%", label: "ตรวจสอบความแท้" },
];

export const searchTypes = [
  { value: "certificate", label: "หมายเลขรับรอง" },
  { value: "serial", label: "หมายเลขซีเรียล" },
  { value: "product", label: "รหัสสินค้า" },
];

export const featuredAmulets: AmuletItem[] = [
  {
    id: "golden-lion",
    title: "Golden Lion Talisman",
    description: "อัญมณีผู้พิทักษ์ที่สร้างความกล้าหาญและความเป็นผู้นำด้วยพลังแห่งความมั่นคง",
    accent: "Royal Guard",
    category: "Guardian",
  },
  {
    id: "moonlit-sapphire",
    title: "Moonlit Sapphire Charm",
    description: "ลักษณะหรูหราและสงบที่ช่วยเสริมสมดุลใจและความชัดเจนของจิตวิญญาณ",
    accent: "Lunar Favor",
    category: "Balance",
  },
  {
    id: "obsidian-eclipse",
    title: "Obsidian Eclipse Seal",
    description: "ชิ้นงานทรงพลังที่สะท้อนความแข็งแกร่งและความตั้งใจที่ยั่งยืน",
    accent: "Shadow Crown",
    category: "Strength",
  },
];

export const latestArticles: ArticleItem[] = [
  {
    id: "certification",
    title: "วิธีรับรองความแท้ของอัญมณีศักดิ์สิทธิ์",
    excerpt: "ค้นพบพิธีกรรมและมาตรฐานที่ช่วยรักษาเส้นสายการสืบทอดและความหมายอันล้ำค่าของชิ้นงาน",
    category: "Craftsmanship",
  },
  {
    id: "talisman-path",
    title: "เลือกเครื่องรางให้ตรงกับเส้นทางของคุณ",
    excerpt: "คำแนะนำในการจับคู่เจตนารมณ์สัญลักษณ์และพลังงานในชีวิตประจำวันอย่างมีสติ",
    category: "Wisdom",
  },
  {
    id: "ritualwear",
    title: "ศิลปะของการแต่งกายเพื่อพิธีกรรมที่หรูหรา",
    excerpt: "ยกระดับประสบการณ์ของอัญมณีด้วยการนำเสนอที่เรียบหรูและงดงาม",
    category: "Lifestyle",
  },
];

export const trustPoints: TrustPoint[] = [
  {
    id: "authenticity",
    title: "รับประกันความแท้",
    description: "ทุกชิ้นงานได้รับการตรวจสอบโดยผู้เชี่ยวชาญและมีเอกสารรับรองที่ชัดเจน",
  },
  {
    id: "private-service",
    title: "บริการส่วนตัว",
    description: "ทีมผู้เชี่ยวชาญพร้อมให้คำปรึกษาอย่างใกล้ชิดและเป็นส่วนตัวตลอด 24 ชั่วโมง",
  },
  {
    id: "premium-delivery",
    title: "การส่งมอบระดับพรีเมียม",
    description: "บรรจุหีบห่ออย่างประณีต พร้อมรายละเอียดเกี่ยวกับประวัติและพลังของชิ้นงาน",
  },
];

export const customerReviews: ReviewItem[] = [
  {
    id: "review-1",
    name: "คุณกานต์",
    role: "ผู้สะสมอัญมณี",
    quote: "ประสบการณ์การซื้อและรับรองน่าประทับใจมาก ทั้งความปลอดภัยและความเป็นส่วนตัว",
  },
  {
    id: "review-2",
    name: "คุณพิมพ์",
    role: "ลูกค้าส่วนตัว",
    quote: "มีความรู้สึกหรูหราและน่าเชื่อถืออย่างแท้จริงจากคำแนะนำและเอกสารรับรอง",
  },
];
