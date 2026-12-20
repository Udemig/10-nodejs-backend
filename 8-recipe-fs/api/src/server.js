import express from "express";
import recipeRoutes from "./routes/index.js";
import cors from "cors";

// express kurulum
const app = express();
const port = 4000;

// cors hatalarını önleyen mw
app.use(cors());

// json verilerini js'e çeviren mw
app.use(express.json());

// tarif route'larını express'e tanıt
app.use(recipeRoutes);

// api'ın çalışcağı portu belirle
app.listen(port, () => console.log(`Server ${port} portunu dinlemeye başladı`));
