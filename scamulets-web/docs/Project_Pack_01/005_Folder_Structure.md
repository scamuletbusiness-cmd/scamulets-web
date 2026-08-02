# SCAmulets Folder Structure

Version: 1.0
Status: Version 1.0 (Frozen)
Last Update: 2026-08-01

---

# 1. Purpose

เอกสารนี้กำหนดโครงสร้างโฟลเดอร์มาตรฐานของโปรเจกต์ SCAmulets เพื่อให้ทุกคนและทุก AI ใช้โครงสร้างเดียวกัน ลดความสับสน และรองรับการขยายระบบในอนาคต

---

# 2. Root Structure

```
scamulets-web/
├── app/
├── components/
├── docs/
├── lib/
├── public/
├── scripts/
├── sql/
├── tests/
├── backups/
├── package.json
├── tsconfig.json
└── README.md
```

---

# 3. app/

ใช้สำหรับ Next.js App Router

ประกอบด้วย

- admin/
- api/
- verify-certificate/
- search/
- page.tsx
- layout.tsx

---

# 4. components/

Reusable UI Components

ตัวอย่าง

- AmuletCard
- SearchBox
- ImageGallery
- CertificateCard
- Navbar
- Footer

---

# 5. lib/

Business Logic

โครงสร้าง

```
lib/
├── models/
├── repositories/
├── services/
├── supabase/
├── mock-data/
```

---

# 6. docs/

Project Documentation

```
docs/
└── Project_Pack/
```

---

# 7. sql/

Database Files

```
sql/
└── migrations/
```

Migration Files

001_schema

002_seed

003_storage

004_rls

005_views

006_functions

---

# 8. public/

Static Files

- logo
- icons
- default images

---

# 9. tests/

Testing

- unit
- integration
- api

---

# 10. Development Rules

- ห้ามสร้างโฟลเดอร์ใหม่โดยไม่มีเหตุผล
- ใช้ชื่อภาษาอังกฤษทั้งหมด
- ใช้ตัวพิมพ์เล็กสำหรับชื่อโฟลเดอร์
- Components ใช้ PascalCase
- Utility ใช้ camelCase

---

# 11. Future Expansion

รองรับการเพิ่ม

- mobile/
- desktop/
- ai/
- analytics/
- marketplace/

โดยไม่กระทบโครงสร้างหลัก

---

End of Document