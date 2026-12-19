// Çalıştır: npm run router  →  http://localhost:3000/api/kitaplar
// Aynı kod 3 dosyaya bölündü: server (kurulum) → routes (adresler) → controllers (iş mantığı)
const express = require("express");
const kitapRoutes = require("./routes/kitap.routes");

const app = express();
app.use(express.json()); // JSON ---> JS

// endpoint'leri sunucuya tanıt
app.use("/api/kitaplar", kitapRoutes);

app.listen(3000);
