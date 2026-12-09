// Điền nội dung ban đầu (chỉ thêm vào bảng còn trống, chạy lại không bị trùng).
// Chạy: npm run db:seed
import { faqs, routes, settings, stops } from "../src/db/schema";
import { openDatabase } from "../src/db/client";
import { SETTING_DEFAULTS } from "../src/lib/content";

const db = openDatabase();

for (const [key, value] of Object.entries(SETTING_DEFAULTS)) {
  db.insert(settings).values({ key, value }).onConflictDoNothing().run();
}

if (db.select().from(routes).all().length === 0) {
  db.insert(routes)
    .values([
      { fromCity: "Đà Nẵng", toCity: "Huế", sortOrder: 1 },
      { fromCity: "Huế", toCity: "Quảng Trị", sortOrder: 2 },
      { fromCity: "Đà Nẵng", toCity: "Quảng Trị", sortOrder: 3 },
    ])
    .run();
}

if (db.select().from(stops).all().length === 0) {
  db.insert(stops)
    .values([
      { city: "Đà Nẵng", areas: "Sân bay quốc tế, Bến xe trung tâm, Nội thành, Liên Chiểu", sortOrder: 1 },
      { city: "Huế", areas: "Phú Lộc, Sân bay Phú Bài, Trung tâm TP Huế", sortOrder: 2 },
      { city: "Quảng Trị", areas: "Hải Lăng, TX Quảng Trị, TP Đông Hà, Khe Sanh và lân cận", sortOrder: 3 },
    ])
    .run();
}

if (db.select().from(faqs).all().length === 0) {
  db.insert(faqs)
    .values([
      {
        question: "Xe có đón tận nhà không?",
        answer: "Có. Tài xế đón và trả tận nhà trong nội thành và vùng lân cận, kể cả sân bay và bến xe.",
        sortOrder: 1,
      },
      {
        question: "Xe chạy giờ nào?",
        answer: "Xe ghép chạy 24/24, có khách là đón. Gọi hoặc nhắn Zalo để giữ chỗ.",
        sortOrder: 2,
      },
      {
        question: "Mang hành lý được không?",
        answer: "Thoải mái trong cốp xe. Đồ cồng kềnh thì báo trước để tài xế sắp xếp.",
        sortOrder: 3,
      },
      {
        question: "Có chạy chiều ngược lại không?",
        answer: "Có. Quảng Trị → Huế → Đà Nẵng, điểm đón tương tự.",
        sortOrder: 4,
      },
    ])
    .run();
}

console.log("Đã điền nội dung ban đầu.");
