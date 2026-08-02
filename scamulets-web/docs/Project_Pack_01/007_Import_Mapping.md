# SCAmulets Import Mapping

Version: 1.0
Status: Version 1.0 (Frozen)

---

# 1. Purpose

เอกสารนี้กำหนดมาตรฐานการนำเข้าข้อมูลจาก Google Sheets ไปยังฐานข้อมูล Supabase เพื่อให้ข้อมูลมีความถูกต้อง สอดคล้อง และสามารถตรวจสอบย้อนหลังได้

---

# 2. Import Principle

- หนึ่งชีต = หนึ่งตาราง
- ชื่อคอลัมน์ต้องตรงกับฐานข้อมูล
- นำเข้าตามลำดับที่กำหนด
- ตรวจสอบข้อมูลก่อน Import ทุกครั้ง

---

# 3. Import Order

1. categories
2. materials
3. finishes
4. historical_periods
5. organizations
6. provinces
7. temples
8. persons
9. ceremonies
10. amulets
11. certificates
12. amulet_images
13. ceremony_persons

---

# 4. Mapping Rules

Google Sheets Header = Database Column

ตัวอย่าง

name_th → name_th

name_en → name_en

description → description

category_id → category_id

temple_id → temple_id

---

# 5. Validation Rules

- Required Fields
- Duplicate Check
- Foreign Key Check
- Date Format
- Number Format

---

# 6. Import Result

ทุกครั้งที่ Import ต้องบันทึก

- วันที่
- ตาราง
- จำนวนรายการ
- จำนวนสำเร็จ
- จำนวนผิดพลาด

---

# 7. Error Handling

หากพบข้อมูลผิดพลาด

- ไม่ Import แถวนั้น
- แสดงข้อความผิดพลาด
- บันทึกลง Import Log

---

# 8. Future Support

รองรับ

- CSV
- Excel
- Google Sheets API
- REST API
- AI Import

---

End of Document