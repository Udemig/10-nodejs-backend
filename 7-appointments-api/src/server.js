const express = require("express");
const appointmentRoutes = require("./routes");

// kurulum
const app = express();
const port = 3000;

// middleware
app.use(express.json());

// endpointleri servera tanıt
app.use("/api/appointments", appointmentRoutes);

// dinlenicek portu belirle
app.listen(port, () => console.log(`Sunucu ${port} portunda çalışıyor`));
