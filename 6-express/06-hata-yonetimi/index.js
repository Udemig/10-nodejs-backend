// Çalıştır: npm run hata  →  http://localhost:3000
// Dene:  /ok · /hata · /async-hata · /kullanici/5 · /kullanici/abc · /yok
const express = require("express");
const app = express();

// Kendi hata sınıfımız: mesajın yanında HTTP durum kodunu da taşır
class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

app.get("/ok", (req, res) => res.json({ mesaj: "SORUN YOK" }));

app.get("/hata", (req, res) => {
  throw new AppError("Beklenmedik bir hata oluştu", 404);
});

app.get("/async-hata", async (req, res) => {
  await new Promise((r) => setTimeout(r, 1000));
  throw new AppError("Veritabanına ulaşılamadı");
});

// Hata Middleware
app.use((err, req, res, next) => {
  // hatanın durum kodunu belirle
  const status = err.status || 500;
  // hatayı console'a logla
  console.error(`X ${status} - ${err.message}`);
  // hatayı gönder
  res.status(status).json({
    status: "error",
    message: status === 500 ? "Sunucuda bir hata oluştu" : err.message,
  });
});

app.listen(3000);
