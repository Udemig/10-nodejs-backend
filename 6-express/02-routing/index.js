// Çalıştır: npm run routing  →  http://localhost:3000
// Dene (Postman / Thunder Client):
//   GET    /                      GET    /urunler
//   GET    /urunler?max=40        GET    /urunler/2   ·  /urunler/99
//   POST   /urunler  {"ad":"Süt","fiyat":25}
//   PATCH  /urunler/2 {"fiyat":55}
//   DELETE /urunler/3
const express = require("express");
const app = express();
app.use(express.json());

let urunler = [
  { id: 1, ad: "Elma", fiyat: 10 },
  { id: 2, ad: "Peynir", fiyat: 50 },
  { id: 3, ad: "Zeytin", fiyat: 30 },
];

// 1) en basit route: method + path + handler
app.get("/", (req, res) => {
  res.send("<h1>Hoş geldiniz!</h1>");
});

// 2) query parametresi: /urunler?max=40
app.get("/urunler", (req, res) => {
  const { max } = req.query;
  const liste = max ? urunler.filter((u) => u.fiyat <= Number(max)) : urunler;
  res.json({ adet: liste.length, urunler: liste });
});

// 3) route parametresi: /urunler/2 → req.params.id (her zaman string!)
app.get("/urunler/:id", (req, res) => {
  const urun = urunler.find((u) => u.id === Number(req.params.id));
  if (!urun) return res.status(404).json({ mesaj: "Ürün bulunamadı" });
  res.json(urun);
});

// 4) CRUD'un geri kalanı: aynı path, farklı method
app.post("/urunler", (req, res) => {
  const yeni = { id: Date.now(), ...req.body };
  urunler.push(yeni);
  res.status(201).json(yeni);
});

app.patch("/urunler/:id", (req, res) => {
  const urun = urunler.find((u) => u.id === Number(req.params.id));
  if (!urun) return res.status(404).json({ mesaj: "Ürün bulunamadı" });
  Object.assign(urun, req.body);
  res.json(urun);
});

app.delete("/urunler/:id", (req, res) => {
  urunler = urunler.filter((u) => u.id !== Number(req.params.id));
  res.status(204).end();
});

// 5) hiçbiri eşleşmezse: 404 (en sonda!)
app.use((req, res) => {
  res.status(404).json({ mesaj: `${req.method} ${req.url} adresi yok` });
});

app.listen(3000, () => console.log("http://localhost:3000"));
