# SCAmulets Coding Standards

Version: 1.0
Status: Locked after approval

---

# 1. Purpose

เอกสารนี้กำหนดมาตรฐานการเขียนโค้ดของโครงการ SCAmulets เพื่อให้โค้ดทั้งระบบมีรูปแบบเดียวกัน อ่านง่าย ดูแลรักษาง่าย และรองรับการทำงานร่วมกันระหว่างนักพัฒนาและ AI

---

# 2. General Principles

- อ่านง่ายมาก่อนเขียนสั้น
- หลีกเลี่ยงการเขียนโค้ดซ้ำ (DRY)
- แยกหน้าที่ของแต่ละไฟล์ให้ชัดเจน
- ทุกฟังก์ชันควรมีหน้าที่เดียว
- แก้ไขในจุดเดียวแล้วมีผลทั่วระบบเมื่อเหมาะสม

---

# 3. Naming Rules

Folders
- ตัวพิมพ์เล็ก
- ใช้ kebab-case เมื่อมีหลายคำ

Files
- React Components: PascalCase
- Utilities: camelCase
- SQL: snake_case

Examples

AmuletCard.tsx
searchService.ts
001_schema_v2.sql

---

# 4. TypeScript

- ใช้ TypeScript ทุกไฟล์
- หลีกเลี่ยง any
- สร้าง Interface หรือ Type สำหรับข้อมูลหลัก

---

# 5. React

- Functional Components เท่านั้น
- ใช้ Hooks
- แยก Components ที่ใช้ซ้ำได้

---

# 6. Database Access

- ใช้ lib/services สำหรับเรียก Supabase
- ไม่เรียกฐานข้อมูลจาก Component โดยตรง

---

# 7. Error Handling

- ตรวจสอบค่าที่รับเข้าทุกครั้ง
- แสดงข้อความผิดพลาดที่เข้าใจง่าย
- บันทึก Error เมื่อจำเป็น

---

# 8. Security

- ไม่เก็บ Secret ใน Source Code
- ใช้ .env สำหรับข้อมูลสำคัญ
- ใช้ Row Level Security ของ Supabase

---

# 9. Documentation

- ฟีเจอร์ใหม่ต้องอัปเดต Project Pack
- SQL ใหม่ต้องเพิ่มใน sql/migrations
- แก้ไขโครงสร้างต้องบันทึกใน CHANGELOG

---

# 10. Definition of Done

งานหนึ่งชิ้นถือว่าเสร็จเมื่อ

- โค้ดทำงานถูกต้อง
- ผ่านการทดสอบ
- เอกสารถูกอัปเดต
- ไม่มี Error ที่ทราบ
- พร้อมส่งต่อไปยังขั้นถัดไป

---

End of Document