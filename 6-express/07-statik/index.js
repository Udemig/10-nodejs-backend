// Çalıştır: npm run statik  →  http://localhost:3000
// express.static: bir klasörü olduğu gibi internete açar (html, css, js, resim).
const express = require("express");
const path = require("path");

const app = express();

// public/ içindeki her dosya, klasör adı olmadan erişilir:
// public/index.html → /      public/stil.css → /stil.css
app.use(express.static(path.join(__dirname, "public")));

// API ve statik dosyalar aynı sunucuda yaşayabilir
app.get("/api/selam", (req, res) => res.json({ mesaj: "Merhaba, API'dan gelen mesaj!!" }));

app.listen(3000);
