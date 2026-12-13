// Çalıştır: npm run http   →  http://localhost:3000
// Aynı küçük API'nin saf Node (http modülü) ile yazılmış hali.
const http = require("http");

// body'yi parça parça toplayan yardımcı (express.json bunu bizim yerimize yapar)
const bodyParser = (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
  });

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost:3000");

  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (url.pathname === "/users" && req.method === "GET") {
    res.writeHead(200);
    return res.end(
      JSON.stringify({
        message: "Kullanıcılar alındı",
        query: Object.fromEntries(url.searchParams),
      }),
    );
  }

  if (url.pathname === "/users" && req.method === "POST") {
    const body = await bodyParser(req);
    res.writeHead(201);
    return res.end(JSON.stringify({ message: "Kullanıcı oluşturuldu", body }));
  }

  // /users/5 gibi adreslerde id'yi elle ayıklıyoruz
  const [, path, id] = url.pathname.split("/");
  if (path === "users" && id && req.method === "DELETE") {
    res.writeHead(200);
    return res.end(JSON.stringify({ message: "Kullanıcı kaldırıldı", id }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: "Adres bulunamadı" }));
});

server.listen(3000, () => console.log("http modülü: http://localhost:3000"));
