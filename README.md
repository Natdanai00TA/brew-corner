# Brew Corner

โปรเจกต์ร้านกาแฟสมมติสำหรับฝึกปฏิบัติรายวิชา **ST2027305 การพัฒนาเว็บแอปพลิเคชันสมัยใหม่** สร้างด้วย Next.js (App Router), React และ Tailwind CSS

ผู้จัดทำ: นายณัฐดนัย โพธิ์บัว (`056750201123-0`, ปวค.2/67)

## การแบ่ง Branch ตามใบงาน

แต่ละใบงานแยก branch เก็บสถานะไว้ให้เปิดย้อนดูได้ ส่วน `main` จะเป็นเวอร์ชันล่าสุดที่ใช้ทำต่อ

| Branch | เนื้อหา |
| :--- | :--- |
| `lab01` | ตั้งค่าโปรเจกต์ `create-next-app`, โครงสร้าง `src/app`, `src/components` และทดสอบ `lint` / `build` |
| `lab02` | จัดหน้า Responsive ด้วย Tailwind CSS (`1 / 2 / 3` คอลัมน์), ประกาศสีแบรนด์ใน `@theme` และสกัด `Button.js` |
| `lab03` | แยกข้อมูลเมนูไป `src/lib/products.js`, แสดงการ์ดด้วย `map` + `key`, เพิ่มฟิลด์ `calories` และทำ `useState` (`LikeButton`, `QuantityPicker`) |
| `lab04` | แยกหน้าด้วย App Router (`/`, `/about`, `/menu`, `/menu/[id]`), ย้าย `Navbar` + `footer` ไป `layout.js`, ทำ `not-found.js` และเชื่อมหน้าด้วย `<Link>` |
| `main` | โค้ดเวอร์ชันล่าสุดของโปรเจกต์ |

## โครงสร้างไฟล์หลัก

```text
src/
├── app/
│   ├── globals.css        # นำเข้า Tailwind CSS และกำหนดสีแบรนด์ใน @theme
│   ├── layout.js          # โครงหลักของทุกหน้า (Navbar, children, Footer)
│   ├── page.js            # หน้าแรก (/)
│   ├── about/
│   │   └── page.js        # หน้าเกี่ยวกับร้าน (/about)
│   └── menu/
│       ├── page.js        # หน้ารายการเมนูทั้งหมด (/menu)
│       ├── not-found.js   # หน้าไม่พบเมนู (404)
│       └── [id]/
│           └── page.js    # หน้ารายละเอียดเมนู (/menu/1, /menu/2, ...)
├── components/
│   ├── Navbar.js          # แถบนำทางหลัก (ใช้ next/link)
│   ├── Button.js          # ปุ่มหลักที่ใช้ซ้ำทั้งเว็บ
│   ├── ProductCard.js     # การ์ดสินค้า รับ props และลิงก์ไป /menu/[id]
│   ├── LikeButton.js      # ปุ่มถูกใจ ("use client" + useState)
│   └── QuantityPicker.js  # ตัวเลือกจำนวน + / - ไม่ต่ำกว่า 0
└── lib/
    └── products.js        # ข้อมูลเมนูทั้งหมด 9 รายการ (named export)
```

## วิธีรันบนเครื่อง

```bash
npm install
npm run dev
```

เปิดดูได้ที่ `http://localhost:3000`

คำสั่งตรวจโค้ดและบิลด์:

```bash
npm run lint
npm run build
```

ถ้าต้องการสลับดูโค้ดของใบงานก่อนหน้า:

```bash
git checkout lab01   # หรือ lab02, lab03
```
