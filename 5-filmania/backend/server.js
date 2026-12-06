const http = require("http");
const handleGet = require("./methods/handle-get");
const handlePost = require("./methods/handle-post");
const handleDelete = require("./methods/handle-delete");
const handleOptions = require("./methods/handle-options");
const handleNotFound = require("./methods/handle-not-found");
const { json } = require("stream/consumers");

// istek methoduna göre çalışacak fonksiyonlar
const handlers = {
  GET: handleGet,
  POST: handlePost,
  DELETE: handleDelete,
  OPTIONS: handleOptions,
};

// sunucu oluştur
const server = http.createServer(async (req, res) => {
  // gelen isteği logla
  console.log(`Gelen istek: method: ${req.method} | url: ${req.url}`);

  // gönderilen cevab'ın veri tipini header'a ekle
  res.setHeader("Content-Type", "application/json");

  // corst hatalarını engellemek için gerekli header (GET)
  res.setHeader("Access-Control-Allow-Origin", "*");

  // istek /movies adresine gelmediyses 404 döndür
  if (req.url.split("/")[1] !== "movies") return handleNotFound(req, res);

  // istek methoduna uygun fonksiyonu seç
  const handler = handlers[req.method];

  // desteklenmeyen method ise 404 döndür
  if (!handler) return handleNotFound(req, res);

  // fonksiyonu çalıştır
  try {
    await handler(req, res);
  } catch (error) {
    res.writeHead(500);
    res.end(
      JSON.stringify({
        success: false,
        message: "Sunucuda bir hata oluştu",
      }),
    );
  }
});

// api'ın çalışıcağı portu belirle
server.listen(4500, () => console.log("API 4500 portunda çalışıyor"));
