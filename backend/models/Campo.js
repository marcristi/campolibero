const mongoose = require("mongoose");

const campoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  sport: { type: String, required: true },
  prezzo: { type: Number, required: true },
});

module.exports = mongoose.model("Campo", campoSchema, "campi");
