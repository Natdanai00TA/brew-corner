export const metadata = { title: "เกี่ยวกับร้าน | Brew Corner" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">เกี่ยวกับร้าน</h1>
      <p className="mt-4 text-stone-600">
        Brew Corner
        คือร้านกาแฟสมมติที่ใช้เป็นโปรเจกต์ตัวอย่างในวิชาการพัฒนาเว็บแอปพลิเคชันสมัยใหม่
        ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
      </p>
      <p className="mt-3 text-stone-600">
        ร้านกาแฟขนาดเล็กที่เน้นเมล็ดกาแฟคั่วใหม่ทุกวัน เปิดบริการ 08:00 –
        18:00 น.
      </p>
    </main>
  );
}
