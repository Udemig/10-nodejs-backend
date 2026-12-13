const express = require("express");
const cors = require("cors");
const app = express();

// 1) hazır (built-in) middleware: body'yi okur
app.use(express.json());

// 2) üçüncü parti middleware: CORS header'larını ekler
app.use(cors());

// 3) kendi middleware'imiz: her isteği loglar. next() demezsek istek burada takılır!
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} -> ${new Date().toLocaleTimeString()}`);
  next();
};
app.use(logger);

// 4) route'a özel middleware: yalnız kullanıldığı route'da çalışır
const apiKeyKontrol = (req, res, next) => {
  if (req.get("api-key") !== "ders123") {
    return res.status(401).json({ mesaj: "API anahtarı gerekli" });
  }
  req.kullanici = "ders-kullanici"; // sonraki adımlara veri taşıyabiliriz
  next();
};

app.get("/herkese", (req, res) => res.json({ mesaj: "Herkes Açık" }));

app.get("/gizli", apiKeyKontrol, (req, res) =>
  res.json({ mesaj: "Gizli bilgi", kullanici: req.kullanici }),
);

// 5) 404: hiçbir route yakalanmadıysa -> her zaman en sonda
app.use((req, res) => res.status(404).json({ mesaj: "Endpoint bulunamadı" }));

app.listen(3000);
