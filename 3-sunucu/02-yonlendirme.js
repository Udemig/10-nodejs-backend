// Çalıştır: node 02-yonlendirme.js
// Dene: /  ·  /urunler  ·  /urun?id=2  ·  /urun?id=99  ·  /baska

const http = require("http");

const urunler = [
  { id: 1, ad: "Elma", fiyat: 10 },
  { id: 2, ad: "Peynir", fiyat: 50 },
  { id: 3, ad: "Zeytin", fiyat: 30 },
];

const sunucu = http.createServer((request, response) => {
  const adres = new URL(request.url, "http://localhost:3000");
  const pathname = adres.pathname;

  if (pathname === "/urunler") {
    response.writeHead(200, { "Content-Type": "application/json;" });
    return response.end(JSON.stringify(urunler));
  }

  if (pathname === "/urun") {
    // istekle gelen id parametresine eriş ve ürünü ara
    const id = Number(adres.searchParams.get("id"));
    const urun = urunler.find((u) => u.id === id);

    // ürün yoksa sunucu çökmesin, 404 dönsün
    if (!urun) {
      response.writeHead(404, { "Content-Type": "application/json;" });
      return response.end("Ürün bulunamadı");
    }

    // ürün bulunuduysa ürün bilgilerini döndür
    response.writeHead(200, { "Content-Type": "application/json;" });
    return response.end(JSON.stringify(urun));
  }

  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  return response.end("<h1>Hoş geldiniz!</h1>");
});

sunucu.listen(3000, () => console.log("http://localhost:3000"));
