const express = require("express");
const router = express.Router();
const campoController = require("../controllers/campoController");
const { verifyJWT, isGestore } = require("../middlewares/authMiddleware");

router.get("/", campoController.getCampi);
router.get("/:id", campoController.getCampo);
router.post("/", verifyJWT, isGestore, campoController.createCampo);
router.delete("/:id", verifyJWT, isGestore, campoController.deleteCampo);

module.exports = router;
