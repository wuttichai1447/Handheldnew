# SScanner - ระบบบริหารจัดการคลังสินค้า (Warehouse Management System)

## ภาพรวมโปรเจกต์

**SScanner** เป็นระบบบริหารจัดการคลังสินค้าที่พัฒนาเพื่อช่วยให้การทำงานในคลังสินค้ามีประสิทธิภาพและลดข้อผิดพลาด โดยมีทั้งส่วนของ Backend API และ Frontend Web Application

---

## โครงสร้างโปรเจกต์

```
sscanner/
├── sct_handheld_api/          # Backend API Server
│   ├── config.js              # ไฟล์ตั้งค่าต่าง ๆ
│   ├── cron-job.js            # งานอัตโนมัติตามเวลา
│   ├── db.js                  # การเชื่อมต่อฐานข้อมูล
│   ├── server.js              # จุดเริ่มต้นของ API Server
│   ├── package.json           # Dependencies และสคริปต์
│   └── package-lock.json      # Lock file
│
└── sct_handheld_web/          # Frontend Web Application
    ├── app/                   # โฟลเดอร์หลักของ Next.js
    │   ├── component/         # คอมโพเนนต์ UI
    │   │   ├── myappbar.tsx   # AppBar
    │   │   └── qrreader.tsx   # อ่าน QR Code
    │   ├── pages/             # หน้าเพจต่าง ๆ
    │   │   ├── auth/          # ระบบเข้าสู่ระบบ
    │   │   ├── Delivery/      # การจัดส่ง
    │   │   ├── GoodsResceipt/ # การรับสินค้า
    │   │   ├── ItemSearch/    # ค้นหาสินค้า
    │   │   ├── Po/            # Purchase Order
    │   │   ├── Stockcount/    # การนับสต็อก
    │   │   ├── StockOnHand/   # สต็อกคงเหลือ
    │   │   └── StockTransfer/ # การโอนสินค้า
    │   ├── layout.tsx         # Layout หลัก
    │   ├── page.tsx           # หน้าแรก
    │   └── provider.tsx       # Context Provider
    ├── cert/                  # ไฟล์ Certificate
    ├── public/                # ไฟล์ Static
    ├── next.config.mjs        # Next.js Config
    ├── tsconfig.json          # TypeScript Config
    ├── package.json           # Dependencies
    └── README.md              # คู่มือโปรเจกต์
```

---

## ฟีเจอร์หลัก

### 1. ระบบเข้าสู่ระบบ (Authentication)
- เข้าสู่ระบบ (Sign In)
- ออกจากระบบ (Sign Out)

### 2. การจัดการสินค้า
- **รับสินค้า (Goods Receipt)**: บันทึกการรับสินค้าเข้าคลัง
- **โอนสินค้า (Stock Transfer)**: โอนสินค้าระหว่างคลัง
- **นับสต็อก (Stock Count)**: ตรวจนับสินค้าคงเหลือ
- **สต็อกคงเหลือ (Stock On Hand)**: ดูสินค้าคงเหลือ

### 3. การค้นหาและจัดการ
- **ค้นหาสินค้า (Item Search)**: ค้นหาสินค้าในระบบ
- **Purchase Order (PO)**: จัดการใบสั่งซื้อ
- **การจัดส่ง (Delivery)**: จัดการการจัดส่งสินค้า

### 4. การสแกน QR Code
- รองรับการสแกน QR Code เพื่อความสะดวกและลดข้อผิดพลาด
- ใช้ **html5-qrcode** library สำหรับเข้าถึงกล้องและสแกน QR Code
- มีปุ่มควบคุม Start/Stop/Close สำหรับการสแกน
- รองรับการสแกนหลายครั้งในหน้าต่าง Modal

---

## เทคโนโลยีที่ใช้

### Backend (sct_handheld_api)
- **Node.js**: Runtime Environment
- **Express.js**: Web Framework (คาดการณ์)
- **Database**: ฐานข้อมูลสำหรับเก็บข้อมูลสินค้าและสต็อก
- **Cron Jobs**: งานอัตโนมัติตามเวลา

### Frontend (sct_handheld_web)
- **Next.js**: React Framework
- **TypeScript**: Type-safe JavaScript
- **React**: UI Library
- **html5-qrcode**: Library สำหรับสแกน QR Code ผ่านกล้อง
- **Material-UI**: UI Component Library
- **Bootstrap**: CSS Framework

---

## การติดตั้งและรันโปรเจกต์

### 1. ติดตั้ง Backend API
```bash
cd sct_handheld_api
npm install
npm start
```

### 2. ติดตั้ง Frontend Web App
```bash
cd sct_handheld_web
npm install
npm run dev
```

---

## การทำงานของระบบสแกน QR Code

### 1. Library ที่ใช้
- **html5-qrcode**: Library หลักสำหรับการสแกน QR Code
- รองรับการเข้าถึงกล้องผ่าน WebRTC API
- ทำงานได้ใน Browser ที่รองรับ getUserMedia

### 2. คอมโพเนนต์ Scanner
```typescript
// ไฟล์: sct_handheld_web/app/component/qrreader.tsx
import { Html5Qrcode } from "html5-qrcode";

const qrConfig = { 
  fps: 10,                    // Frame rate per second
  qrbox: { width: 220, height: 220 }  // ขนาดพื้นที่สแกน
};

// เริ่มการสแกน
html5QrCode.start(
  { facingMode: "environment" },  // ใช้กล้องหลัง
  qrConfig,
  qrCodeSuccessCallback,          // callback เมื่อสแกนสำเร็จ
  qrCodeErrorCallback            // callback เมื่อเกิดข้อผิดพลาด
);
```

### 3. การใช้งานในหน้าต่าง ๆ
- **GoodsReceipt**: สแกน QR Code สำหรับรับสินค้า
- **StockTransfer**: สแกน QR Code สำหรับโอนสินค้า
- **StockCount**: สแกน QR Code สำหรับนับสต็อก
- **Delivery**: สแกน QR Code สำหรับการจัดส่ง
- **ItemSearch**: สแกน QR Code สำหรับค้นหาสินค้า

### 4. ฟีเจอร์การควบคุม
- **Start**: เริ่มการสแกน
- **Stop**: หยุดการสแกน
- **Close**: ปิดหน้าต่างสแกน
- **Modal Dialog**: แสดงในหน้าต่าง Modal สำหรับ UX ที่ดี

---

## การใช้งาน

1. **เข้าสู่ระบบ**: เปิดเว็บแอปพลิเคชันและเข้าสู่ระบบ
2. **เลือกฟีเจอร์**: เลือกฟีเจอร์ที่ต้องการใช้งาน เช่น รับสินค้า, นับสต็อก
3. **สแกน QR Code**: ใช้ QR Reader สแกนสินค้า
4. **บันทึกข้อมูล**: ระบบจะบันทึกข้อมูลผ่าน API Server

---

## กลุ่มเป้าหมาย

- **พนักงานคลังสินค้า**: ใช้สำหรับรับสินค้า, โอนสินค้า, นับสต็อก
- **ผู้จัดการคลัง**: ใช้สำหรับดูรายงานและจัดการสต็อก
- **เจ้าหน้าที่จัดส่ง**: ใช้สำหรับจัดการการจัดส่งสินค้า

---

## ข้อดีของระบบ

- **ลดข้อผิดพลาด**: ใช้ QR Code แทนการกรอกข้อมูลด้วยมือ
- **ประหยัดเวลา**: ระบบอัตโนมัติช่วยลดเวลาการทำงาน
- **ข้อมูลเรียลไทม์**: ข้อมูลอัพเดททันที
- **ใช้งานง่าย**: Interface ที่เข้าใจง่าย

---

## การพัฒนาต่อ

- เพิ่มระบบรายงาน (Reporting)
- เพิ่มระบบแจ้งเตือน (Notifications)
- เพิ่มระบบจัดการผู้ใช้ (User Management)
- เพิ่มระบบ Audit Trail

---

## การสนับสนุน

หากมีปัญหาหรือข้อสงสัยในการใช้งาน กรุณาติดต่อทีมพัฒนา

---

*อัพเดทล่าสุด: 2024*
