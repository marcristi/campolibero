const mongoose = require("mongoose");

const utenteSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  ruolo: { type: String, enum: ["giocatore", "gestore"], default: "giocatore" },
});

module.exports = mongoose.model("Utente", utenteSchema, "utenti");
//l nome della collezione nel database (senza, Mongoose la chiamerebbe utentes)
