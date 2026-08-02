# SCAmulets Google Sheets Design

Version: 1.0
Status: Version 1.0 (Frozen)
Last Update: 2026-08-01

---

# 1. Purpose

Google Sheets ใช้เป็นเครื่องมือสำหรับกรอกข้อมูล ตรวจสอบ และนำเข้าข้อมูลเข้าสู่ฐานข้อมูล SCAmulets โดยไม่แก้ไขข้อมูลใน Supabase โดยตรง

---

# 2. Design Principles

- หนึ่งแถว = หนึ่งรายการข้อมูล
- หนึ่งชีต = หนึ่งตารางฐานข้อมูล
- ชื่อคอลัมน์ต้องตรงกับชื่อคอลัมน์ในฐานข้อมูล
- ห้ามเปลี่ยนชื่อคอลัมน์เอง
- รองรับการ Import แบบ Batch

---

# 3. Sheet Structure

Master Sheets

- categories
- materials
- finishes
- historical_periods
- organizations
- provinces

Core Sheets

- temples
- persons
- ceremonies
- amulets
- certificates
- amulet_images

Relation Sheets

- ceremony_persons

---

# 4. Column Naming

ใช้ชื่อเดียวกับ Database

ตัวอย่าง

category_id

material_id

temple_id

organization_id

created_at

updated_at

---

# 5. Data Validation

Google Sheets ควรใช้ Validation สำหรับ

- Dropdown
- Yes / No
- Status
- Date
- Number

ลดความผิดพลาดของข้อมูลก่อน Import

---

# 6. Import Rules

ลำดับการ Import

1. Master Data
2. Temples
3. Persons
4. Ceremonies
5. Amulets
6. Certificates
7. Images
8. Relation Tables

---

# 7. Image Data

Google Sheets เก็บเฉพาะ

- image_type
- image_url
- caption
- display_order
- is_primary

ไฟล์จริงอยู่ใน Supabase Storage

---

# 8. Certificate Data

Google Sheets ใช้สำหรับ

- certificate_number
- issue_date
- owner_name
- status

---

# 9. Maintenance Rules

- ห้ามเพิ่มคอลัมน์เอง
- ห้ามลบคอลัมน์
- ห้ามเปลี่ยนชื่อชีต
- ทุกการเปลี่ยนแปลงต้องอัปเดต Project Pack

---

# 10. Future Expansion

รองรับ

- Multi-language
- AI Import
- OCR Import
- Excel Import
- CSV Import
- API Import

โดยยังใช้โครงสร้างเดียวกัน

---

End of Document