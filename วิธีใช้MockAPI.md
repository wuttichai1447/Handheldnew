# วิธีใช้ Mock API แทน External API

## 🎯 วัตถุประสงค์

Mock API Server เป็นเครื่องมือสำหรับการพัฒนาและทดสอบ โดยจำลอง External API ที่โปรเจกต์ต้องการเรียกใช้ ทำให้สามารถ:
- ✅ พัฒนาและทดสอบได้โดยไม่ต้องพึ่ง External API จริง
- ✅ ทดสอบ Frontend และ Backend ได้โดยไม่มีปัญหา Network
- ✅ ควบคุมข้อมูลที่ได้ตอบกลับ (Mock Data)

---

## 🚀 วิธีใช้งาน

### ขั้นตอนที่ 1: รัน Mock API Server

เปิด Terminal/PowerShell ใหม่ แล้วรัน:

```bash
cd c:\sscanner\sct_handheld_api
npm run mock-api
```

**สิ่งที่ควรเห็น:**
```
🚀 Mock API Server starting...
📡 Will run on port: 8080
✅ Mock API Server is running on http://localhost:8080
```

**หรือถ้าต้องการ auto-reload:**
```bash
npm run mock-api:dev
```

---

### ขั้นตอนที่ 2: ตั้งค่า Backend ให้ใช้ Mock API

แก้ไขไฟล์ `sct_handheld_api/.env`:

```env
# Database Configuration
DB_SERVER_IP=127.0.0.1
DB_PORT=3307
USER_NAME=root
PASSWORD=
DATABASE=sscanner_db

# API Configuration
NEXT_PORT=3400

# ใช้ Mock API (สำหรับการพัฒนา)
NEXT_URL_ENDPOINT=http://localhost:8080
```

---

### ขั้นตอนที่ 3: Restart Backend API

หยุด Backend เดิม (ถ้ารันอยู่) แล้วรันใหม่:

```bash
cd c:\sscanner\sct_handheld_api
npm start
```

---

### ขั้นตอนที่ 4: ทดสอบ

1. **ทดสอบ Mock API โดยตรง:**
   - เปิดเบราว์เซอร์: `http://localhost:8080`
   - ควรเห็น: `{"message":"Mock API Server is running",...}`

2. **ทดสอบผ่าน Backend API:**
   - เปิดเบราว์เซอร์: `http://localhost:3400`
   - ทดสอบ endpoints เช่น:
     - `http://localhost:3400/items/groups`
     - `http://localhost:3400/items`

---

## 📋 Mock API Endpoints ที่มี

Mock API Server มี endpoints ต่อไปนี้:

### Authentication
- `POST /Login` - จำลองการ Login
- `POST /Logout` - จำลองการ Logout

### Items
- `GET /Items` - ข้อมูลสินค้าทั้งหมด
- `GET /Items/Groups` - กลุ่มสินค้า
- `GET /Items/Categories` - หมวดหมู่สินค้า
- `GET /Items/Standards` - มาตรฐานสินค้า
- `GET /Items/Materials` - วัสดุ
- `GET /Items/PatchCoatings` - การเคลือบผิว
- `GET /Items/Finisheds` - กระบวนการผลิต
- `GET /Items/SOMs` - ระบบหน่วยวัด
- `GET /Items/Stock` - สต็อกสินค้า
- `GET /Items/StockBatch` - สต็อกแบบ Batch
- `GET /Items/Searchfields` - ฟิลด์สำหรับค้นหา

### Receipt
- `GET /Receipt` - รายการรับสินค้า
- `GET /Receipt/Doc` - เอกสารรับสินค้า
- `GET /Receipt/Line` - รายละเอียดรับสินค้า
- `POST /Receipt` - สร้างการรับสินค้า
- `PUT /Receipt` - อัพเดทการรับสินค้า
- `DELETE /Receipt/Line` - ลบรายการรับสินค้า
- `GET /Receipt/FailRemark` - หมายเหตุความล้มเหลว

### Delivery
- `GET /Delivery` - รายการจัดส่ง
- `GET /Delivery/Doc` - เอกสารจัดส่ง
- `GET /Delivery/Line` - รายละเอียดจัดส่ง
- `POST /Delivery` - สร้างการจัดส่ง
- `DELETE /Delivery/Line` - ลบรายการจัดส่ง

### Stock Transfer
- `GET /StockTransfer/Locations` - ตำแหน่งคลังสินค้า
- `GET /StockTransfer` - ข้อมูลการโอนสินค้า
- `POST /StockTransfer` - สร้างการโอนสินค้า
- `PUT /StockTransfer` - อัพเดทการโอนสินค้า
- `DELETE /StockTransfer` - ลบการโอนสินค้า

### Stock Count
- `GET /StockCount` - รายการนับสต็อก
- `GET /StockCount/Doc` - เอกสarnนับสต็อก
- `GET /StockCount/Location` - ตำแหน่งนับสต็อก
- `POST /StockCount` - สร้างการนับสต็อก
- `POST /StockCount/Location` - อัพเดทตำแหน่งนับสต็อก
- `POST /StockCount/NotIN` - สินค้าไม่อยู่ในระบบ
- `PUT /StockCount` - เสร็จสิ้นการนับสต็อก
- `DELETE /StockCount` - ลบการนับสต็อก

### Stock On Hand
- `GET /StockOnHand/Check` - ตรวจสอบสต็อกคงเหลือ

### Order
- `GET /Order` - รายการ Order
- `GET /Order/Doc` - เอกสาร Order
- `GET /Order/Line` - รายละเอียด Order
- `POST /Order` - สร้าง Order
- `POST /Order/Location` - อัพเดทตำแหน่ง Order
- `PUT /Order` - อัพเดท Order
- `DELETE /Order/Line` - ลบรายการ Order

---

## 🔧 การปรับแต่ง Mock API

### เปลี่ยนพอร์ต

แก้ไขใน `sct_handheld_api/.env`:

```env
MOCK_API_PORT=9090
```

หรือแก้ไขใน `mock-api-server.js`:

```javascript
const port = process.env.MOCK_API_PORT || 8080;
```

### เพิ่ม Mock Data

แก้ไขไฟล์ `mock-api-server.js` เพื่อเพิ่มข้อมูล mock ที่ต้องการ

ตัวอย่าง: เพิ่มข้อมูลสินค้าใน `/Items` endpoint

```javascript
app.get("/Items", (req, res) => {
  const mockItems = [
    // เพิ่มข้อมูลสินค้าที่นี่
    {
      ItemCode: "ITEM003",
      ItemName: "Your Custom Item",
      // ... ข้อมูลอื่นๆ
    }
  ];
  
  res.json(mockItems);
});
```

---

## 📊 สถานการณ์การใช้งาน

### Development (การพัฒนา)
```env
NEXT_URL_ENDPOINT=http://localhost:8080
```

### Production (ใช้งานจริง)
```env
NEXT_URL_ENDPOINT=https://api.yourcompany.com/api
```

---

## 🎯 ข้อดีของการใช้ Mock API

1. **ไม่ต้องพึ่ง External API** - พัฒนาได้ทันที
2. **ควบคุมข้อมูล** - กำหนด mock data ตามที่ต้องการ
3. **ทดสอบได้เร็ว** - ไม่ต้องรอ External API response
4. **Offline Development** - พัฒนาได้แม้ไม่มี Internet

---

## ⚠️ หมายเหตุ

- Mock API **ไม่ใช่** การทดแทน External API จริง
- ใช้สำหรับ **Development และ Testing** เท่านั้น
- ก่อน Deploy Production ต้องเปลี่ยนเป็น External API จริง
- Mock Data อาจไม่ตรงกับข้อมูลจริง

---

## 🔄 วิธีสลับระหว่าง Mock API และ Real API

### ใช้ Mock API:
```env
NEXT_URL_ENDPOINT=http://localhost:8080
```

### ใช้ Real API:
```env
NEXT_URL_ENDPOINT=https://api.yourcompany.com/api
```

**หมายเหตุ:** ต้อง Restart Backend API หลังจากแก้ไข `.env`

---

## ✅ Checklist การใช้ Mock API

- [ ] รัน Mock API Server: `npm run mock-api`
- [ ] ตั้งค่า `NEXT_URL_ENDPOINT=http://localhost:8080` ใน `.env`
- [ ] Restart Backend API: `npm start`
- [ ] ทดสอบ Mock API: เปิด `http://localhost:8080`
- [ ] ทดสอบ Backend: เปิด `http://localhost:3400/items/groups`
- [ ] ทดสอบ Frontend: เปิด `http://localhost:3000`
