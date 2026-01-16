# 🔧 แก้ไขปัญหา Database Connection Timeout

## สถานการณ์ปัจจุบัน
- ✅ MySQL ทำงานอยู่ (XAMPP พอร์ต 3307)
- ✅ phpMyAdmin เชื่อมต่อได้
- ❌ Backend API เชื่อมต่อไม่ได้ (ETIMEDOUT)

## ขั้นตอนการแก้ไข

### 1. ตรวจสอบไฟล์ `.env`

ไฟล์ `.env` ควรมีค่าดังนี้:

```env
DB_SERVER_IP=127.0.0.1
DB_PORT=3307
USER_NAME=root
PASSWORD=
DATABASE=sscanner_db
NEXT_PORT=3400
NEXT_URL_ENDPOINT=
```

**⚠️ สำคัญ:**
- `PASSWORD=` ต้องเป็นค่าว่าง (ไม่มี password สำหรับ XAMPP)
- `DB_PORT=3307` ต้องตรงกับพอร์ตที่ XAMPP ใช้

### 2. ทดสอบการเชื่อมต่อ

รันคำสั่งนี้เพื่อทดสอบ:

```bash
cd c:\sscanner\sct_handheld_api
node check-db.js
```

หรือ:

```bash
node test-db-connection.js
```

### 3. ถ้ายังเชื่อมต่อไม่ได้ - ลองเปลี่ยน IP

บางครั้งต้องใช้ `localhost` แทน `127.0.0.1`:

แก้ไขไฟล์ `.env`:
```env
DB_SERVER_IP=localhost
```

### 4. ตรวจสอบ MySQL Configuration

ตรวจสอบว่า MySQL bind กับ IP address ที่ถูกต้อง:

1. เปิด XAMPP Control Panel
2. คลิก "Config" ที่ MySQL
3. เลือก "my.ini" หรือ "my.cnf"
4. ตรวจสอบว่า `bind-address` เป็น:
   ```
   bind-address = 127.0.0.1
   ```
   หรือ
   ```
   bind-address = 0.0.0.0
   ```

### 5. รีสตาร์ท MySQL

1. ใน XAMPP Control Panel คลิก "Stop" ที่ MySQL
2. รอสักครู่
3. คลิก "Start" อีกครั้ง

### 6. รีสตาร์ท Backend API

```bash
cd c:\sscanner\sct_handheld_api
npm start
```

ควรเห็นข้อความ:
```
✅ DB Connected Success!
✅ Connected to: 127.0.0.1:3307/sscanner_db
```

## คำสั่งทดสอบเพิ่มเติม

### ทดสอบการเชื่อมต่อด้วย MySQL Client

```bash
mysql -u root -h 127.0.0.1 -P 3307
```

ถ้าเข้าได้แสดงว่า MySQL ทำงานปกติ

### ตรวจสอบ Port

```bash
netstat -ano | findstr ":3307"
```

ควรเห็น MySQL listening อยู่

## ถ้ายังแก้ไม่ได้

1. ตรวจสอบ Windows Firewall ว่าบล็อกพอร์ต 3307 หรือไม่
2. ลองปิด Antivirus ชั่วคราว
3. ตรวจสอบว่าไม่มีโปรแกรมอื่นใช้พอร์ต 3307
