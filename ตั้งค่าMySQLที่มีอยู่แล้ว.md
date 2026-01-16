# ตั้งค่า MySQL สำหรับโปรเจกต์ SScanner (เมื่อมี MySQL อยู่แล้ว)

## สถานะปัจจุบัน

จากที่ตรวจสอบ คุณมี:
- ✅ MySQL Server รันอยู่ที่ `127.0.0.1:3307` (พอร์ต 3307 ไม่ใช่ 3306)
- ✅ phpMyAdmin เข้าถึงได้ที่ `localhost:81/phpmyadmin`

## ขั้นตอนการตั้งค่า

### 1. สร้างฐานข้อมูล `sscanner_db`

**วิธีที่ 1: ผ่าน phpMyAdmin (แนะนำ)**

1. เปิด phpMyAdmin ที่ `http://localhost:81/phpmyadmin`
2. คลิกแท็บ "SQL" ที่ด้านบน
3. คัดลอกและวางโค้ด SQL นี้:

```sql
CREATE DATABASE IF NOT EXISTS sscanner_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

4. คลิก "Go" หรือกด F5

**วิธีที่ 2: ผ่าน MySQL Command Line**

```bash
mysql -h 127.0.0.1 -P 3307 -u root -p
```

จากนั้นรัน:
```sql
CREATE DATABASE IF NOT EXISTS sscanner_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

### 2. สร้างตาราง `item_details`

**ผ่าน phpMyAdmin:**

1. เลือกฐานข้อมูล `sscanner_db` จากเมนูด้านซ้าย
2. คลิกแท็บ "SQL"
3. เปิดไฟล์ `sct_handheld_api/create_database.sql` และคัดลอกเนื้อหาทั้งหมด
4. วางในช่อง SQL แล้วคลิก "Go"

หรือรัน SQL นี้:

```sql
USE sscanner_db;

CREATE TABLE IF NOT EXISTS item_details (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ItemCode VARCHAR(255),
  ItemName VARCHAR(255),
  ItmsGrpCod VARCHAR(255),
  ItmsGrpNam VARCHAR(255),
  FrgnName VARCHAR(255),
  CodeBars VARCHAR(255),
  OnHand DECIMAL(10,2),
  IsCommited DECIMAL(10,2),
  OnOrder DECIMAL(10,2),
  InvntryUom VARCHAR(50),
  U_Part_No VARCHAR(255),
  U_Product_cate VARCHAR(255),
  U_Mfg_PN VARCHAR(255),
  U_OEM_PN VARCHAR(255),
  U_SysOfMea VARCHAR(255),
  U_Standard VARCHAR(255),
  U_Size VARCHAR(255),
  U_Material VARCHAR(255),
  U_Finished VARCHAR(255),
  U_Extra VARCHAR(255),
  U_Rel_Stand VARCHAR(255),
  U_Patch_Coa VARCHAR(255),
  U_Bak_Con VARCHAR(255),
  U_Heat_Tre VARCHAR(255),
  U_Thread_Size VARCHAR(255),
  U_Nom_Size VARCHAR(255),
  U_Thread_Len VARCHAR(255),
  U_Thread_Pit VARCHAR(255),
  U_Threading VARCHAR(255),
  U_Thread_End VARCHAR(255),
  U_Head_Type VARCHAR(255),
  U_Drive_Type VARCHAR(255),
  U_Drive_Size VARCHAR(255),
  U_Internal_Dia VARCHAR(255),
  U_Thickness VARCHAR(255),
  U_Nut_Type VARCHAR(255),
  U_Washer_Type VARCHAR(255),
  U_SEM_Type VARCHAR(255),
  U_Standoff_Body VARCHAR(255),
  U_Standoff_Thre VARCHAR(255),
  U_Body_Len VARCHAR(255),
  U_Overall_Len VARCHAR(255),
  U_Rivet_Type VARCHAR(255),
  U_Rivet_Head VARCHAR(255),
  U_Grip_Rang VARCHAR(255),
  U_Rivet_Body VARCHAR(255),
  U_Rivet_Man VARCHAR(255),
  U_Rivet_Nut_Head VARCHAR(255),
  U_Rivet_Nut_Body VARCHAR(255),
  U_Rivet_Nut_End VARCHAR(255),
  U_Outside_Dia VARCHAR(255),
  U_Across_Flat VARCHAR(255),
  U_Hole_Dia VARCHAR(255),
  U_Body_Dia VARCHAR(255),
  U_Panel_Thick VARCHAR(255),
  U_Metal_Sheet VARCHAR(255),
  U_Material_Dia VARCHAR(255),
  U_Material_Thick VARCHAR(255),
  U_Weld_Part VARCHAR(255),
  U_Metal_Clip VARCHAR(255),
  U_Plastic_Clip VARCHAR(255),
  U_Thread_Nom VARCHAR(255),
  Picture1 TEXT,
  Picture2 TEXT,
  Picture3 TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_itemcode (ItemCode),
  INDEX idx_itemname (ItemName),
  INDEX idx_group (ItmsGrpCod),
  INDEX idx_codebars (CodeBars),
  INDEX idx_partno (U_Part_No)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
```

### 3. ตั้งค่าไฟล์ `.env` ในโฟลเดอร์ `sct_handheld_api`

สร้างหรือแก้ไขไฟล์ `.env`:

```env
# Database Configuration
# หมายเหตุ: ใช้พอร์ต 3307 ตามที่ MySQL ของคุณใช้
DB_SERVER_IP=127.0.0.1
DB_PORT=3307
USER_NAME=root
PASSWORD=your_mysql_password
DATABASE=sscanner_db

# API Configuration
NEXT_PORT=3400
NEXT_URL_ENDPOINT=https://your-external-api-url.com/api
```

**⚠️ สำคัญ:** 
- แก้ไข `PASSWORD` เป็นรหัสผ่าน MySQL ที่ถูกต้อง
- ตรวจสอบว่า `DB_PORT=3307` ถูกตั้งค่าไว้ (เพราะ MySQL ของคุณใช้พอร์ต 3307 ไม่ใช่ 3306)

### 4. ทดสอบการเชื่อมต่อ

รัน Backend API:

```bash
cd sct_handheld_api
npm start
```

คุณควรเห็นข้อความ:
```
✅ DB Connected Success!
```

หากเห็น warning หรือ error ให้ตรวจสอบ:
- รหัสผ่าน MySQL ถูกต้องหรือไม่
- พอร์ต 3307 ถูกต้องหรือไม่
- ฐานข้อมูล `sscanner_db` ถูกสร้างแล้วหรือไม่

## ตรวจสอบข้อมูลใน MySQL

หลังจากรัน API แล้ว คุณสามารถตรวจสอบข้อมูลใน phpMyAdmin:

1. เปิด phpMyAdmin
2. เลือกฐานข้อมูล `sscanner_db`
3. คลิกที่ตาราง `item_details` เพื่อดูข้อมูล

## Troubleshooting

### ปัญหา: "Access denied for user"

**แก้ไข:**
- ตรวจสอบรหัสผ่าน MySQL ในไฟล์ `.env`
- ลองสร้าง user ใหม่สำหรับโปรเจกต์นี้:

```sql
CREATE USER 'sscanner_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON sscanner_db.* TO 'sscanner_user'@'localhost';
FLUSH PRIVILEGES;
```

แล้วใช้ `USER_NAME=sscanner_user` ในไฟล์ `.env`

### ปัญหา: "Cannot connect to MySQL server"

**แก้ไข:**
- ตรวจสอบว่า MySQL รันอยู่: ดูที่ phpMyAdmin หรือ Service
- ตรวจสอบว่า `DB_PORT=3307` ถูกตั้งค่าไว้ใน `.env`
- ตรวจสอบว่า `DB_SERVER_IP=127.0.0.1` หรือ `localhost`

### ปัญหา: "Unknown database 'sscanner_db'"

**แก้ไข:**
- ตรวจสอบว่าสร้างฐานข้อมูล `sscanner_db` แล้ว
- ตรวจสอบการสะกดชื่อฐานข้อมูลในไฟล์ `.env`
