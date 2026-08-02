# SCAmulets Data Validation

Version: 1.0
Status: Draft
Owner: SCAmulets
Last Update: 2026-08-01

---

# Purpose

กำหนดมาตรฐานการตรวจสอบข้อมูลก่อน Import เข้าสู่ระบบ SCAmulets

Validation ทุกขั้นต้องผ่านก่อนข้อมูลจะเข้าสู่ Supabase

---

# Validation Levels

## Level 1

Required Field

- ห้ามเว้นว่าง

ตัวอย่าง

- ชื่อพระ
- หมวดหมู่
- วัด
- จังหวัด

---

## Level 2

Data Type

ตรวจสอบประเภทข้อมูล

- Text
- Number
- Date
- Boolean
- UUID

---

## Level 3

Reference Validation

ข้อมูลต้องอ้างอิง Master Data

เช่น

Province

ต้องอยู่ใน

Master Provinces

Temple

ต้องอยู่ใน

Master Temples

Category

ต้องอยู่ใน

Master Categories

---

## Level 4

Duplicate Check

ตรวจสอบข้อมูลซ้ำ

เช่น

- รหัสพระ
- Certificate Number
- QR Code

---

## Level 5

Image Validation

ตรวจสอบ

- URL ถูกต้อง
- รูปภาพเข้าถึงได้
- รูปหลักต้องมี 1 รูป

---

## Level 6

Business Rules

ตัวอย่าง

- ปีสร้างต้องไม่มากกว่าปีปัจจุบัน
- ราคาต้องมากกว่า 0
- น้ำหนักต้องไม่ติดลบ

---

# Error Levels

Critical

Import ไม่ได้

Warning

Import ได้แต่แจ้งเตือน

Information

แสดงข้อมูลเพิ่มเติม

---

# Import Requirement

Import ได้เฉพาะข้อมูลที่ผ่าน Validation ทั้งหมด

---

# Success Criteria

ลดความผิดพลาดของข้อมูลก่อนเข้าสู่ฐานข้อมูลให้มากที่สุด

---

End of Document