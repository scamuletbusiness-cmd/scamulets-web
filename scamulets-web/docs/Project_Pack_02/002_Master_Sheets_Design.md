# SCAmulets Master Sheets Design

Version: 1.0
Status: Draft
Owner: SCAmulets
Last Update: 2026-08-01

---

# Purpose

กำหนดโครงสร้าง Google Sheets ทั้งระบบให้สอดคล้องกับฐานข้อมูล Supabase

Google Sheets จะเป็นระบบจัดการข้อมูลหลักของทีมงาน

---

# Master Sheets

## 1. Dashboard

ใช้แสดง

- จำนวนพระทั้งหมด
- จำนวนวัด
- จำนวนหมวดหมู่
- จำนวนรูปภาพ
- Import ล่าสุด
- Error ล่าสุด

---

## 2. Provinces

ตารางจังหวัด

เชื่อมกับ

public.provinces

---

## 3. Organizations

ตารางองค์กร

เชื่อมกับ

public.organizations

---

## 4. Temples

ตารางวัด

เชื่อมกับ

public.temples

---

## 5. Categories

หมวดหมู่พระ

เชื่อมกับ

public.categories

---

## 6. Materials

วัสดุ

เชื่อมกับ

public.materials

---

## 7. Historical Periods

ยุคสมัย

เชื่อมกับ

public.historical_periods

---

## 8. Certificates

ข้อมูลใบรับรอง

เชื่อมกับ

public.certificates

---

## 9. Amulets

ข้อมูลพระ

เชื่อมกับ

public.amulets

---

## 10. Images

รูปภาพพระ

เชื่อมกับ

public.amulet_images

---

## 11. Import Log

เก็บประวัติการ Import

- วันที่
- ผู้ใช้งาน
- จำนวนข้อมูล
- จำนวน Error
- สถานะ

---

# Design Principles

- หนึ่ง Sheet ต่อหนึ่ง Table
- ชื่อคอลัมน์ตรงกับ Supabase
- ห้ามแก้ไข Primary Key
- ใช้ Validation ทุกช่องที่จำเป็น
- Import ได้โดยไม่ต้องแก้ไขข้อมูล

---

# Success Criteria

ทีมงานสามารถจัดการข้อมูลทั้งหมดผ่าน Google Sheets โดยไม่ต้องเปิด Supabase

---

End of Document