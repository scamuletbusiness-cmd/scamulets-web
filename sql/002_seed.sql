BEGIN;

-- =====================================================
-- CATEGORIES
-- =====================================================

INSERT INTO categories (name_th, name_en, description) VALUES
('พระปิดตา', 'Pidta', 'พระปิดตา'),
('พระสมเด็จ', 'Somdej', 'พระสมเด็จ'),
('พระรอด', 'Rod', 'พระรอด'),
('พระผง', 'Powder Amulet', 'พระเนื้อผง'),
('พระเหรียญ', 'Coin Amulet', 'พระเหรียญ'),
('พระกริ่ง', 'Kring', 'พระกริ่ง'),
('พระชัยวัฒน์', 'Chaiwat', 'พระชัยวัฒน์'),
('พระบูชา', 'Buddha Statue', 'พระบูชา'),
('เครื่องราง', 'Talisman', 'เครื่องราง'),
('ตะกรุด', 'Takrut', 'ตะกรุด'),
('ลูกอม', 'Look Om', 'ลูกอม'),
('เบี้ยแก้', 'Bia Gae', 'เบี้ยแก้'),
('มีดหมอ', 'Ritual Knife', 'มีดหมอ'),
('ผ้ายันต์', 'Yantra Cloth', 'ผ้ายันต์'),
('แหวน', 'Ring', 'แหวน'),
('กำไล', 'Bracelet', 'กำไล'),
('ล็อกเก็ต', 'Locket', 'ล็อกเก็ต'),
('อื่นๆ', 'Other', 'อื่นๆ')
ON CONFLICT (name_th) DO NOTHING;

-- =====================================================
-- MATERIALS
-- =====================================================

INSERT INTO materials (name_th, name_en, description) VALUES
('ทองคำ','Gold','ทองคำ'),
('เงิน','Silver','เงิน'),
('นาก','Pink Gold','นาก'),
('ทองแดง','Copper','ทองแดง'),
('ทองเหลือง','Brass','ทองเหลือง'),
('สัมฤทธิ์','Bronze','สัมฤทธิ์'),
('โลหะผสม','Alloy','โลหะผสม'),
('ตะกั่ว','Lead','ตะกั่ว'),
('ดีบุก','Tin','ดีบุก'),
('เหล็กน้ำพี้','Nam Phi Iron','เหล็กน้ำพี้'),
('เหล็กไหล','Lek Lai','เหล็กไหล'),
('เนื้อผง','Powder','เนื้อผง'),
('ผงว่าน','Herbal Powder','ผงว่าน'),
('ดิน','Clay','ดิน'),
('หิน','Stone','หิน'),
('ไม้','Wood','ไม้'),
('งาช้าง','Ivory','งาช้าง'),
('เขาสัตว์','Horn','เขาสัตว์'),
('แก้ว','Glass','แก้ว'),
('เรซิน','Resin','เรซิน'),
('พลาสติก','Plastic','พลาสติก'),
('อื่นๆ','Other','อื่นๆ')
ON CONFLICT (name_th) DO NOTHING;

-- =====================================================
-- FINISHES
-- =====================================================

INSERT INTO finishes (name_th, name_en, description) VALUES
('เดิม','Original','สภาพเดิม'),
('รมดำ','Blackened','รมดำ'),
('กะไหล่ทอง','Gold Plated','กะไหล่ทอง'),
('กะไหล่เงิน','Silver Plated','กะไหล่เงิน'),
('ชุบทอง','Gold Coated','ชุบทอง'),
('ชุบเงิน','Silver Coated','ชุบเงิน'),
('ลงยา','Enamel','ลงยา'),
('ลงรัก','Lacquer','ลงรัก'),
('ขัดเงา','Polished','ขัดเงา'),
('อื่นๆ','Other','อื่นๆ')
ON CONFLICT (name_th) DO NOTHING;

-- =====================================================
-- HISTORICAL PERIODS
-- =====================================================

INSERT INTO historical_periods (name_th, name_en, description) VALUES
('ก่อนปี 2500','Before 1957','ก่อนปี พ.ศ.2500'),
('2500-2510','1957-1967','พ.ศ.2500-2510'),
('2511-2520','1968-1977','พ.ศ.2511-2520'),
('2521-2530','1978-1987','พ.ศ.2521-2530'),
('2531-2540','1988-1997','พ.ศ.2531-2540'),
('2541-2550','1998-2007','พ.ศ.2541-2550'),
('2551-2560','2008-2017','พ.ศ.2551-2560'),
('2561-ปัจจุบัน','2018-Present','พ.ศ.2561-ปัจจุบัน')
ON CONFLICT (name_th) DO NOTHING;
-- =====================================================
-- ORGANIZATIONS
-- =====================================================

INSERT INTO organizations (name_th, name_en, description) VALUES
('สมาคมผู้นิยมพระเครื่องพระบูชาไทย','Thai Amulet & Buddha Image Collectors Association',''),
('สมาคมพระเครื่องไทย','Thai Amulet Association',''),
('ศูนย์พระเครื่องมาตรฐาน','Standard Amulet Center',''),
('ชมรมพระเครื่อง','Amulet Club',''),
('อื่นๆ','Other','')
ON CONFLICT (name_th) DO NOTHING;

-- =====================================================
-- PROVINCES (1/2)
-- =====================================================

INSERT INTO provinces (name_th, name_en) VALUES
('กรุงเทพมหานคร','Bangkok'),
('กระบี่','Krabi'),
('กาญจนบุรี','Kanchanaburi'),
('กาฬสินธุ์','Kalasin'),
('กำแพงเพชร','Kamphaeng Phet'),
('ขอนแก่น','Khon Kaen'),
('จันทบุรี','Chanthaburi'),
('ฉะเชิงเทรา','Chachoengsao'),
('ชลบุรี','Chonburi'),
('ชัยนาท','Chai Nat'),
('ชัยภูมิ','Chaiyaphum'),
('ชุมพร','Chumphon'),
('เชียงราย','Chiang Rai'),
('เชียงใหม่','Chiang Mai'),
('ตรัง','Trang'),
('ตราด','Trat'),
('ตาก','Tak'),
('นครนายก','Nakhon Nayok'),
('นครปฐม','Nakhon Pathom'),
('นครพนม','Nakhon Phanom'),
('นครราชสีมา','Nakhon Ratchasima'),
('นครศรีธรรมราช','Nakhon Si Thammarat'),
('นครสวรรค์','Nakhon Sawan'),
('นนทบุรี','Nonthaburi'),
('นราธิวาส','Narathiwat'),
('น่าน','Nan'),
('บึงกาฬ','Bueng Kan'),
('บุรีรัมย์','Buriram'),
('ปทุมธานี','Pathum Thani'),
('ประจวบคีรีขันธ์','Prachuap Khiri Khan'),
('ปราจีนบุรี','Prachin Buri'),
('ปัตตานี','Pattani'),
('พระนครศรีอยุธยา','Phra Nakhon Si Ayutthaya'),
('พะเยา','Phayao'),
('พังงา','Phang Nga'),
('พัทลุง','Phatthalung'),
('พิจิตร','Phichit'),
('พิษณุโลก','Phitsanulok'),
('เพชรบุรี','Phetchaburi')
,
('เพชรบูรณ์','Phetchabun'),
('แพร่','Phrae'),
('ภูเก็ต','Phuket'),
('มหาสารคาม','Maha Sarakham'),
('มุกดาหาร','Mukdahan'),
('แม่ฮ่องสอน','Mae Hong Son'),
('ยะลา','Yala'),
('ยโสธร','Yasothon'),
('ร้อยเอ็ด','Roi Et'),
('ระนอง','Ranong'),
('ระยอง','Rayong'),
('ราชบุรี','Ratchaburi'),
('ลพบุรี','Lopburi'),
('ลำปาง','Lampang'),
('ลำพูน','Lamphun'),
('เลย','Loei'),
('ศรีสะเกษ','Sisaket'),
('สกลนคร','Sakon Nakhon'),
('สงขลา','Songkhla'),
('สตูล','Satun'),
('สมุทรปราการ','Samut Prakan'),
('สมุทรสงคราม','Samut Songkhram'),
('สมุทรสาคร','Samut Sakhon'),
('สระแก้ว','Sa Kaeo'),
('สระบุรี','Saraburi'),
('สิงห์บุรี','Sing Buri'),
('สุโขทัย','Sukhothai'),
('สุพรรณบุรี','Suphan Buri'),
('สุราษฎร์ธานี','Surat Thani'),
('สุรินทร์','Surin'),
('หนองคาย','Nong Khai'),
('หนองบัวลำภู','Nong Bua Lam Phu'),
('อ่างทอง','Ang Thong'),
('อำนาจเจริญ','Amnat Charoen'),
('อุดรธานี','Udon Thani'),
('อุตรดิตถ์','Uttaradit'),
('อุทัยธานี','Uthai Thani'),
('อุบลราชธานี','Ubon Ratchathani')
ON CONFLICT (name_th) DO NOTHING;

COMMIT;