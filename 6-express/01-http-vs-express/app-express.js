// app-http.js ile birebir aynı API; bu sefer Express ile.
const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json()); // body'yi otomatik JS nesnesine çevirir
app.use(cors()); // CORS headerlarını otomatik ekler

app.get("/users", (req, res) => {
  res.status(200).json({ message: "Kullanıcılar alındı", query: req.query });
});

app.post("/users", (req, res) => {
  res.status(201).json({ message: "Kullanıcı oluşturuldu", body: req.body });
});

app.delete("/users/:id", (req, res) => {
  res.status(204).json({ message: "Kullanıcı kaldırıldı", id: req.params.id });
});

app.use((req, res) => {
  res.status(404).json({ message: "Adres bulunamadı" });
});

app.listen(4000, () => console.log("express: http://localhost:4000"));
