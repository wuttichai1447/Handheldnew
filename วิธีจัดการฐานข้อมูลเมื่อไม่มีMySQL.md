# วิธีจัดการฐานข้อมูลเมื่อไม่มี MySQL ในเครื่อง

## ทางเลือกที่ 1: ใช้ Docker (แนะนำ - เร็วและง่ายที่สุด) ⭐

### ข้อดี
- ✅ ติดตั้งง่ายและรวดเร็ว
- ✅ ไม่ต้องติดตั้ง MySQL ลงเครื่องโดยตรง
- ✅ ลบออกได้ง่ายเมื่อไม่ต้องการใช้
- ✅ ใช้ทรัพยากรน้อย

### วิธีติดตั้ง

**1. ติดตั้ง Docker Desktop**
- ดาวน์โหลดและติดตั้งจาก: https://www.docker.com/products/docker-desktop/
- สำหรับ Windows: ดาวน์โหลด Docker Desktop for Windows

**2. รัน MySQL Container**

```bash
docker run --name mysql-sscanner \
  -e MYSQL_ROOT_PASSWORD=rootpassword \
  -e MYSQL_DATABASE=sscanner_db \
  -p 3306:3306 \
  -d mysql:8.0
```

**3. ตั้งค่าไฟล์ `.env` ใน `sct_handheld_api/`:**

```env
DB_SERVER_IP=localhost
USER_NAME=root
PASSWORD=rootpassword
DATABASE=sscanner_db
NEXT_PORT=3400
NEXT_URL_ENDPOINT=https://your-external-api-url.com/api
```

**4. สร้าง Table ที่จำเป็น** (ถ้าต้องการ)

หลังจาก container รันแล้ว ให้เข้าไปใน MySQL:

```bash
docker exec -it mysql-sscanner mysql -uroot -prootpassword
```

จากนั้นสร้าง table `item_details` (ดูโครงสร้างจากโค้ดใน `server.js`):

```sql
CREATE DATABASE IF NOT EXISTS sscanner_db;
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
  -- เพิ่มคอลัมน์อื่น ๆ ตามที่ใช้ในโค้ด
  Picture1 TEXT,
  Picture2 TEXT,
  Picture3 TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## ทางเลือกที่ 2: ติดตั้ง MySQL บนเครื่อง

### สำหรับ Windows:

**1. ดาวน์โหลด MySQL Installer**
- ไปที่: https://dev.mysql.com/downloads/installer/
- เลือก MySQL Installer for Windows

**2. ติดตั้งและตั้งค่า**
- ระหว่างติดตั้งให้ตั้งค่า root password
- เลือกติดตั้ง MySQL Server และ MySQL Workbench

**3. สร้างฐานข้อมูล**

เปิด MySQL Command Line Client หรือ MySQL Workbench แล้วรัน:

```sql
CREATE DATABASE sscanner_db;
```

**4. ตั้งค่าไฟล์ `.env`:**
```env
DB_SERVER_IP=localhost
USER_NAME=root
PASSWORD=your_root_password
DATABASE=sscanner_db
NEXT_PORT=3400
NEXT_URL_ENDPOINT=https://your-external-api-url.com/api
```

---

## ทางเลือกที่ 3: ใช้ Remote Database (Cloud)

### ตัวเลือก Cloud Database:

1. **MySQL on AWS RDS**
2. **Google Cloud SQL**
3. **Azure Database for MySQL**
4. **PlanetScale** (MySQL compatible, free tier)
5. **Supabase** (PostgreSQL แต่สามารถใช้ MySQL connection pool)

### ตัวอย่างการตั้งค่า:

```env
DB_SERVER_IP=your-cloud-db-host.amazonaws.com
USER_NAME=your_username
PASSWORD=your_password
DATABASE=sscanner_db
NEXT_PORT=3400
NEXT_URL_ENDPOINT=https://your-external-api-url.com/api
```

---

## ทางเลือกที่ 4: แก้ไขโค้ดให้ทำงานโดยไม่ต้องมี Database (สำหรับทดสอบ Frontend)

หากต้องการทดสอบเฉพาะ Frontend และไม่ต้องการตั้งค่า Database ตอนนี้ สามารถแก้ไข `db.js` ให้ไม่ throw error เมื่อเชื่อมต่อไม่ได้:

### วิธีแก้ไข (Optional):

แก้ไขไฟล์ `sct_handheld_api/db.js`:

```javascript
const mysql = require("mysql2");
require("dotenv").config();

// ตรวจสอบว่ามีการตั้งค่า database หรือไม่
const hasDbConfig = process.env.DB_SERVER_IP && 
                    process.env.USER_NAME && 
                    process.env.DATABASE;

let conn = null;

if (hasDbConfig) {
  const config = {
    host: process.env.DB_SERVER_IP,
    user: process.env.USER_NAME,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
  };

  conn = new mysql.createConnection(config);

  conn.connect((err) => {
    if (err) {
      console.warn("⚠️  Database connection failed:", err.message);
      console.warn("⚠️  API will work but database features will be disabled");
    } else {
      console.log("✅ DB Connected Success!");
    }
  });
} else {
  console.warn("⚠️  Database configuration not found. Running without database.");
}

module.exports = {
  mysql,
  conn,
};
```

**หมายเหตุ:** การแก้ไขนี้จะทำให้ API ทำงานได้ แต่ endpoints ที่ใช้ database จะไม่ทำงาน

---

## คำแนะนำ

### สำหรับการทดสอบเริ่มต้น:
- ⭐ **แนะนำใช้ Docker** - เร็วที่สุดและไม่ทำให้เครื่องสกปรก

### สำหรับการพัฒนา:
- ใช้ **Local MySQL** หรือ **Docker** ตามสะดวก

### สำหรับ Production:
- ใช้ **Cloud Database** เพื่อความเสถียรและความปลอดภัย

---

## ขั้นตอนต่อไปหลังจากติดตั้ง Database

1. รัน Backend API: `cd sct_handheld_api && npm start`
2. ตรวจสอบว่าเชื่อมต่อ database สำเร็จ (ควรเห็น "DB Connected Success!" ใน console)
3. รัน Frontend: `cd sct_handheld_web && npm run dev`

---

## คำสั่ง Docker ที่มีประโยชน์

```bash
# เริ่ม container
docker start mysql-sscanner

# หยุด container
docker stop mysql-sscanner

# ดู logs
docker logs mysql-sscanner

# ลบ container (ระวัง! ข้อมูลจะหาย)
docker rm -f mysql-sscanner

# เข้าไปใน MySQL command line
docker exec -it mysql-sscanner mysql -uroot -prootpassword

# Backup database
docker exec mysql-sscanner mysqldump -uroot -prootpassword sscanner_db > backup.sql

# Restore database
docker exec -i mysql-sscanner mysql -uroot -prootpassword sscanner_db < backup.sql
```
