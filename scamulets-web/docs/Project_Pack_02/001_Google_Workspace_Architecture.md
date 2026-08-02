# SCAmulets Google Workspace Architecture

Version: 1.0
Status: Draft
Owner: SCAmulets
Last Update: 2026-08-01

---

# 1. Vision

Google Workspace เป็นศูนย์กลางการจัดการข้อมูลทั้งหมดของระบบ SCAmulets ก่อนส่งข้อมูลเข้าสู่ Supabase

ระบบนี้ถูกออกแบบเพื่อให้ทีมงานสามารถทำงานร่วมกันได้อย่างปลอดภัย มีมาตรฐาน และรองรับข้อมูลจำนวนมาก

---

# 2. Objectives

- จัดการข้อมูลผ่าน Google Sheets
- ลดข้อผิดพลาดในการกรอกข้อมูล
- ตรวจสอบข้อมูลก่อน Import
- เชื่อมต่อ Supabase
- รองรับการทำงานหลายคน
- รองรับ Marketplace ในอนาคต

---

# 3. Core Components

Google Sheets

↓

Apps Script

↓

Validation

↓

Import Service

↓

Supabase

↓

Website

---

# 4. Master Sheets

ระบบประกอบด้วย Master Sheets ดังนี้

- Provinces
- Organizations
- Temples
- Categories
- Materials
- Historical Periods
- Certificates
- Amulets
- Images

---

# 5. User Roles

Administrator

Data Manager

Reviewer

Viewer

---

# 6. Data Flow

Google Sheets

↓

Validation

↓

Approval

↓

Import

↓

Supabase

↓

Website

---

# 7. Future Expansion

- Dealer Platform
- Marketplace
- AI Search
- OCR
- QR Authentication
- REST API
- Mobile App

---

# 8. Success Criteria

เมื่อระบบนี้เสร็จ ทีมงานสามารถเพิ่ม แก้ไข ตรวจสอบ และ Import ข้อมูลเข้าสู่ระบบได้อย่างถูกต้อง พร้อมรองรับการขยายระบบในอนาคต

---

End of Document