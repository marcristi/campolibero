const express = require("express");
const router = express.Router();
const prenotazioneController = require("../controllers/prenotazioneController");
const { verifyJWT, isGestore } = require("../middlewares/authMiddleware");

router.get("/campo/:campoId", prenotazioneController.getOreOccupate);
router.get("/mie", verifyJWT, prenotazioneController.getMiePrenotazioni);
router.get(
  "/",
  verifyJWT,
  isGestore,
  prenotazioneController.getTuttePrenotazioni,
);
router.post("/", verifyJWT, prenotazioneController.createPrenotazione);
router.delete("/:id", verifyJWT, prenotazioneController.deletePrenotazione);

module.exports = router;
