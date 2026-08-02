# SCAmulets Database Design

Version: 1.0
Status: Version 1.0 (Frozen)
Last Update: 2026-08-01

---

# 1. Database Philosophy

SCAmulets ใช้ PostgreSQL (Supabase) เป็นฐานข้อมูลหลักของระบบ

หลักการออกแบบ

- Single Source of Truth
- Normalize Data
- UUID Primary Key
- Foreign Key Integrity
- Easy Expansion
- AI Ready

---

# 2. Database Structure

Master Tables

- categories
- materials
- finishes
- historical_periods
- organizations
- provinces

Core Tables

- temples
- persons
- ceremonies
- amulets
- certificates
- amulet_images

Relation Tables

- ceremony_persons

---

# 3. Primary Keys

ทุกตารางใช้

UUID

เป็น Primary Key

ตัวอย่าง

id UUID PRIMARY KEY

---

# 4. Relationships

categories

↓

amulets

materials

↓

amulets

finishes

↓

amulets

historical_periods

↓

amulets

temples

↓

amulets

organizations

↓

temples

provinces

↓

temples

ceremonies

↓

amulets

amulets

↓

amulet_images

amulets

↓

certificates

persons

↓

ceremony_persons

ceremonies

↓

ceremony_persons

---

# 5. Naming Convention

Tables

snake_case

Columns

snake_case

Primary Key

id

Foreign Key

xxx_id

Examples

category_id

material_id

temple_id

certificate_id

---

# 6. Standard Columns

ทุกตารางควรมี

id

created_at

updated_at

เมื่อเหมาะสม

status

remarks

description

---

# 7. Storage

Buckets

amulet-images

certificates

Database จะเก็บเฉพาะ URL

---

# 8. Views

ใช้ Views สำหรับ

- Public Website
- Search
- Dashboard
- API

ไม่ Query ตารางจริงโดยตรงเมื่อไม่จำเป็น

---

# 9. Functions

ใช้ Functions สำหรับ

- Generate Code
- Lookup Name
- Cover Image
- Image Count

---

# 10. Security

ใช้

Row Level Security

Policies

Views

Functions

เพื่อแยกสิทธิ์การเข้าถึงข้อมูล

---

# 11. Future Expansion

รองรับการเพิ่ม

- Marketplace
- Auction
- Inventory
- Transactions
- AI Search
- OCR
- Statistics
- Mobile

โดยไม่ต้องเปลี่ยน Schema หลัก

---

End of Document