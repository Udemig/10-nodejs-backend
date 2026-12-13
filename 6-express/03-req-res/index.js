// req ve res nesnelerinin işe yarayan alanları, tek yerde.
const express = require("express");
const app = express();
app.use(express.json());

// POST /ozet/42?sira=artan  (body: {"ad":"Ayşe"}, header: x-demo: merhaba)
app.post("/ozet/:id", (req, res) => {
  res.json({
    method: req.method, //           "POST"
    url: req.originalUrl, //         "/ozet/42?sira=artan"
    path: req.path, //               "/ozet/42"
    params: req.params, //           { id: "42" }
    query: req.query, //             { sira: "artan" }
    body: req.body, //               { ad: "Ayşe" }   (express.json sayesinde)
    headers: { "x-demo": req.get("x-demo") }, // header okuma
  });
});

// res ile yanıt vermenin yolları
app.get("/json", (req, res) => res.json({ tip: "json" })); //         nesne -> json
app.get("/metin", (req, res) => res.send("düz metin")); //            metin / HTML
app.get("/durum", (req, res) => res.status(201).json({ ok: true })); // status + json
app.get("/bos", (req, res) => res.status(204).end()); //              gövdesiz yanıt
app.get("/eski", (req, res) => res.redirect("/json")); //             yönlendirme
app.get("/baslik", (req, res) => {
  res.set("Dil", "türkçe"); //                                        header ekkle
  res.json({ mesaj: "Header ayarlandı" });
});

app.listen(3000, () => console.log("http://localhost:3000"));
