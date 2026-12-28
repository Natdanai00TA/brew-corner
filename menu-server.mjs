import http from "node:http";

const items = [
  { id: 1, name: "Espresso", price: 60 },
  { id: 2, name: "Latte", price: 75 },
  { id: 3, name: "Matcha Latte", price: 85 },
];

const server = http.createServer((req, res) => {
  // หน่วงเวลา 0.3 วินาที เพื่อจำลองเซิร์ฟเวอร์ที่ตอบช้า
  setTimeout(() => {
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.setHeader("access-control-allow-origin", "*"); // ให้เบราว์เซอร์เรียก API นี้ได้ (ใช้ในตัวอย่าง Client)
    res.end(
      JSON.stringify({
        time: new Date().toLocaleTimeString("th-TH", { hour12: false }),
        items,
      }),
    );
  }, 300);
});

server.listen(4010, () => {
  console.log("Mock API พร้อมใช้งานที่ http://localhost:4010");
});
