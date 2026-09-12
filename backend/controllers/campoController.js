const Campo = require("../models/Campo");
const Prenotazione = require("../models/Prenotazione");

const getCampi = async (req, res) => {
  try {
    const campi = await Campo.find();
    res.json(campi);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const getCampo = async (req, res) => {
  try {
    const campo = await Campo.findById(req.params.id);
    if (!campo) {
      return res.status(404).json({ messaggio: "Campo non trovato" });
    }
    res.json(campo);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const createCampo = async (req, res) => {
  try {
    const { nome, sport, prezzo } = req.body;

    if (!nome || !sport || !prezzo) {
      return res
        .status(400)
        .json({ messaggio: "Nome, sport e prezzo sono obbligatori" });
    }

    const campo = await Campo.create({
      nome: nome,
      sport: sport,
      prezzo: prezzo,
    });
    res.status(201).json(campo);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const deleteCampo = async (req, res) => {
  try {
    const campo = await Campo.findByIdAndDelete(req.params.id);
    if (!campo) {
      return res.status(404).json({ messaggio: "Campo non trovato" });
    }

    await Prenotazione.deleteMany({ campo: req.params.id });

    res.json({ messaggio: "Campo eliminato" });
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

module.exports = { getCampi, getCampo, createCampo, deleteCampo };
