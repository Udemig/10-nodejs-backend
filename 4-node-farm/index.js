// Çalıştır: node index.js
// Dene: /urunler  ·  /urun?id=0
// Veri (data.json) + şablon (html) = sunucunun ürettiği sayfa
const http = require("http");
const fs = require("fs");
const path = require("path");
const replaceTemplate = require("./utils/replaceTemplate");

// dosyaları sunucu açılırken BİR KEZ okunur
const read = (...file) => fs.readFileSync(path.join(__dirname, ...file), "utf-8");

const overviewHTML = read("templates", "overview.html");
const productHTML = read("templates", "product.html");
const cardHTML = read("templates", "card.html");
const data = JSON.parse(read("dev-data", "data.json"));

const server = http.createServer((request, response) => {
  // hangi endpointe istek geldiğini bul
  const address = new URL(request.url, "http://localhost:3001");
  const pathname = address.pathname;

  // yanıt headerlarını belirle
  response.setHeader("Content-Type", "text/html; charset=utf-8");

  if (pathname === "/urunler") {
    // ürün sayısı kadar hart html'i oluştur
    const cards = data.map((product) => replaceTemplate(cardHTML, product)).join("");

    // şablondaki {%PRODUCT_CARDS%} yazan yere kartları yerleştir
    const sayfa = overviewHTML.replace("{%PRODUCT_CARDS%}", cards);

    return response.end(sayfa);
  }

  if (pathname === "/urun") {
    // url'deki id parametresine eriş ve ürünü bul
    const id = Number(address.searchParams.get("id"));
    const product = data.find((product) => product.id === id);

    // ürün bulunamadıysa 404 dön
    if (!product) {
      response.statusCode = 404;
      return response.end("<h1>Ürün bulunamadı</h1>");
    }

    // ürün bulunduysa şablonu güncelleyip gönder
    return response.end(replaceTemplate(productHTML, product));
  }

  // isteğe gönderilecek yanıt
  response.end("<h1>Sunucuya Hoş Geldiniz!</h1>");
});

// dinleyeceği portu belirle
server.listen(3001, () => console.log("http://localhost:3001"));
