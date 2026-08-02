# SCAmulets Project Charter

Version: 1.0
Status: Version 1.0 (Frozen)
Owner: SCAmulets
Last Update: 2026-08-01

---

# 1. Project Vision

SCAmulets เป็นระบบฐานข้อมูลและเว็บไซต์สำหรับจัดเก็บ ค้นหา จัดการ และเผยแพร่ข้อมูลพระเครื่องไทยอย่างเป็นมาตรฐาน โดยเน้นความถูกต้องของข้อมูล ความสามารถในการขยายระบบ และการนำ AI มาช่วยค้นหาและวิเคราะห์ข้อมูลในอนาคต

---

# 2. Primary Objectives

- จัดเก็บข้อมูลพระเครื่องอย่างเป็นระบบ
- รองรับข้อมูลหลายหมื่นถึงหลายแสนรายการ
- รองรับการค้นหาหลายรูปแบบ
- รองรับการนำเข้าข้อมูลจาก Google Sheets
- รองรับระบบใบรับรองพระเครื่อง
- รองรับระบบรูปภาพหลายรูปต่อพระหนึ่งองค์
- รองรับการขยายระบบในอนาคตโดยไม่ต้องรื้อฐานข้อมูล

---

# 3. Project Scope

ระยะที่ 1

- Database
- Google Sheets Import
- Admin Website
- Public Website
- Image Storage
- Certificate System

ระยะที่ 2

- Mobile Support
- REST API
- AI Search
- OCR
- QR Verification

ระยะที่ 3

- Marketplace
- Auction
- Membership
- Statistics Dashboard
- Machine Learning

---

# 4. Core Technologies

Frontend

- Next.js
- React
- TypeScript

Backend

- Supabase

Database

- PostgreSQL

Storage

- Supabase Storage

Authentication

- Supabase Auth

Import

- Google Sheets

Version Control

- Git
- GitHub

Deployment

- Vercel

---

# 5. Design Principles

- Database First
- Single Source of Truth
- Modular Design
- Reusable Components
- Clean Architecture
- Strong Type Safety
- Easy Maintenance

---

# 6. Naming Standards

Database

snake_case

Example

amulet_images

Code

camelCase

Example

getAmuletImages()

Component

PascalCase

Example

AmuletCard.tsx

---

# 7. Project Rules

- ห้ามเปลี่ยน Database Schema โดยไม่มี Migration
- ห้ามแก้ไขโครงสร้างหลักโดยไม่อัปเดต Project Pack
- ทุกการเปลี่ยนแปลงต้องบันทึกใน CHANGELOG
- ทุก Feature ใหม่ต้องสามารถขยายต่อได้
- หลีกเลี่ยงการเขียนโค้ดซ้ำ
- ทุก Module ต้องแยกหน้าที่ชัดเจน

---

# 8. Long-term Goal

SCAmulets จะเป็นแพลตฟอร์มมาตรฐานสำหรับฐานข้อมูลพระเครื่องไทย ที่สามารถรองรับ

- เว็บไซต์
- Mobile
- API
- AI
- Marketplace
- QR Authentication
- Data Analytics

โดยใช้ฐานข้อมูลชุดเดียว

---

# 9. Success Criteria

เมื่อโครงการเสร็จสมบูรณ์ ระบบต้องสามารถ

- เพิ่มข้อมูลพระ
- แก้ไขข้อมูล
- ค้นหาข้อมูล
- แสดงรูปภาพ
- ออกใบรับรอง
- Import จาก Google Sheets
- Export ข้อมูล
- รองรับผู้ใช้งานจำนวนมาก
- ขยายระบบในอนาคตได้โดยไม่ต้องรื้อโครงสร้าง

---

End of Document