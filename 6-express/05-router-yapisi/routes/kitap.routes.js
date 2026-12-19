const express = require("express");
const { getAll, getOne, create, update, remove } = require("../controllers/kitap.controller");

// Mini uygulama: kendi route'larını taşır, server.js'e takılır
const router = express.Router();

router.get("/", getAll); //               GET      /api/kitaplar
router.post("/", create); //              POST     /api/kitaplar
router.get("/:id", getOne); //            GET      /api/kitaplar/:id
router.patch("/:id", update); //          PATCH    /api/kitaplar/:id
router.delete("/:id", remove); //         DELETE   /api/kitaplar/:id

// aynı path'e bağlı methodları zincirlemek de mümkün:
router.route("/").get(getAll).post(create);
router.route("/:id").get(getOne).patch(update).delete(remove);

module.exports = router;
