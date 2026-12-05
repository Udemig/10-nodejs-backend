const http = require("http");

// sunucu oluştur
const server = http.createServer((req, res) => {
  // gelen isteği logla
  console.log(`Gelen istek: method: ${req.method} | url: ${req.url}`);

  // gönderilen cevab'ın veri tipini header'a ekle
  res.setHeader("Content-Type", "application/json");

  // yanıt gönder
  res.end(JSON.stringify({ message: "Backend'den selamlar" }));
});

// api'ın çalışıcağı portu belirle
server.listen(4500, () => console.log("API 4500 portunda çalışıyor"));
