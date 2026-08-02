# SCAmulets System Architecture

Version: 1.0
Status: Version 1.0 (Frozen)
Last Update: 2026-08-01

---

# 1. Overview

SCAmulets ถูกออกแบบให้เป็นระบบแบบ Modular Architecture โดยแยกแต่ละส่วนออกจากกันอย่างชัดเจน เพื่อให้สามารถพัฒนา ทดสอบ และขยายระบบในอนาคตได้ง่าย

---

# 2. High-Level Architecture

```
Google Sheets
        │
        ▼
 Import Mapping
        │
        ▼
 Supabase Database
        │
 ┌──────┼────────┐
 ▼      ▼        ▼
Storage API   Auth
 │
 ▼
Next.js Website
 │
 ├──────────────┐
 ▼              ▼
Admin       Public Website
```

---

# 3. Main Components

## Frontend

- Next.js
- React
- TypeScript

หน้าที่

- Admin Panel
- Public Website
- Search
- Certificate Viewer

---

## Backend

Supabase

ประกอบด้วย

- PostgreSQL
- Auth
- Storage
- Row Level Security
- Functions
- Views

---

## Database

Single Source of Truth

ข้อมูลทั้งหมดเก็บใน PostgreSQL เพียงแห่งเดียว

---

## Storage

ใช้ Supabase Storage

Buckets

- amulet-images
- certificates

---

## Authentication

Supabase Auth

Roles

- Admin
- Editor
- Viewer

---

## Import Layer

Google Sheets

↓

Import Mapping

↓

Database

รองรับการ Import จำนวนมาก

---

## API

REST API

รองรับ

- Website
- Mobile
- AI
- External Services

---

# 4. Folder Structure

```
app/
components/
lib/
scripts/
sql/
docs/
public/
tests/
```

---

# 5. Database Flow

Google Sheets

↓

Import Mapping

↓

Validation

↓

Supabase

↓

Views

↓

API

↓

Frontend

---

# 6. Image Flow

Upload

↓

Storage Bucket

↓

Image URL

↓

Database

↓

Website

---

# 7. Certificate Flow

Certificate

↓

Database

↓

QR Code

↓

Verification Page

---

# 8. Search Flow

User

↓

Search API

↓

Database Views

↓

Results

---

# 9. Future Expansion

ระบบสามารถรองรับ

- Mobile App
- Marketplace
- Auction
- AI Search
- OCR
- Analytics
- Dashboard
- REST API
- GraphQL
- Multi-language

โดยไม่ต้องเปลี่ยนโครงสร้างฐานข้อมูล

---

# 10. Architecture Principles

- Database First
- Modular Design
- Reusable Components
- Single Source of Truth
- Security First
- Easy Maintenance
- Scalable
- AI Ready

---

End of Document