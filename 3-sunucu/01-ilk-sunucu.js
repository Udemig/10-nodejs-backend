const http = require("http");

// sunucuyu oluştur
const server = http.createServer((request, response) => {
  // isteği logla
  console.log("İstek geldi:", request.url);
  // isteğe yanıt gönderme
  response.end("Merhaba, ben bir sunucuyum!");
});

// sunucunun dinleyeceği portu belirle
server.listen(3000, () => {
  console.log("Sunucu çalışıyor: http://localhost:3000");
});

// Çalıştır: node 01-ilk-sunucu.js  →  tarayıcıda http://localhost:3000
// Durdurmak için terminalde Ctrl + C
