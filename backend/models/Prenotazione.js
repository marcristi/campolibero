const mongoose = require("mongoose");

const prenotazioneSchema = new mongoose.Schema({
  campo: { type: mongoose.Schema.Types.ObjectId, ref: "Campo", required: true },
  utente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utente",
    required: true,
  },
  data: { type: String, required: true },
  ora: { type: Number, required: true },
});

module.exports = mongoose.model(
  "Prenotazione",
  prenotazioneSchema,
  "prenotazioni",
);
