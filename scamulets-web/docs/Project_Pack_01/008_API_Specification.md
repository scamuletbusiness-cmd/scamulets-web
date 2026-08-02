# SCAmulets API Specification

Version: 1.0
Status: Draft
Last Update: 2026-08-01

---

# 1. Purpose

เอกสารนี้กำหนดมาตรฐานของ API สำหรับระบบ SCAmulets เพื่อให้ทุกส่วนของระบบใช้ข้อมูลร่วมกันได้อย่างเป็นมาตรฐาน

---

# 2. API Principles

- RESTful API
- JSON Format
- HTTPS Only
- Versioning (/api/v1)
- Authentication Required สำหรับ Admin API

---

# 3. API Groups

## Public API

- Search Amulets
- View Amulet Details
- View Temple Details
- View Person Details
- View Certificate

---

## Admin API

- Create
- Update
- Delete
- Upload Image
- Manage Certificate

---

# 4. Authentication

ใช้ Supabase Auth

Roles

- Admin
- Editor
- Viewer

---

# 5. Response Format

Success

- success
- data
- message

Error

- success
- error
- code

---

# 6. Future API

รองรับ

- Mobile
- AI
- OCR
- QR Verify
- Marketplace

---

End of Document