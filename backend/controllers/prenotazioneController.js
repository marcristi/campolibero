const Prenotazione = require("../models/Prenotazione");
const Campo = require("../models/Campo");

const getOreOccupate = async (req, res) => {
  try {
    const campoId = req.params.campoId;
    const data = req.query.data;

    if (!data) {
      return res.status(400).json({ messaggio: "Indica la data" });
    }

    const prenotazioni = await Prenotazione.find({
      campo: campoId,
      data: data,
    });
    const ore = prenotazioni.map((p) => p.ora);

    res.json(ore);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const createPrenotazione = async (req, res) => {
  try {
    const { campo, data, ora } = req.body;

    if (!campo || !data || !ora) {
      return res
        .status(400)
        .json({ messaggio: "Campo, data e ora sono obbligatori" });
    }

    if (ora < 9 || ora > 22) {
      return res
        .status(400)
        .json({ messaggio: "Si può prenotare solo dalle 9 alle 22" });
    }

    const oggi = new Date().toISOString().split("T")[0];
    if (data < oggi) {
      return res
        .status(400)
        .json({ messaggio: "Non puoi prenotare una data passata" });
    }

    const campoTrovato = await Campo.findById(campo);
    if (!campoTrovato) {
      return res.status(404).json({ messaggio: "Campo non trovato" });
    }

    const giaPrenotata = await Prenotazione.findOne({
      campo: campo,
      data: data,
      ora: ora,
    });
    if (giaPrenotata) {
      return res.status(409).json({ messaggio: "Quest'ora è già prenotata" });
    }

    const prenotazione = await Prenotazione.create({
      campo: campo,
      data: data,
      ora: ora,
      utente: req.utente._id,
    });

    req.io.emit("prenotazioni-aggiornate");

    res.status(201).json(prenotazione);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const getMiePrenotazioni = async (req, res) => {
  try {
    const prenotazioni = await Prenotazione.find({
      utente: req.utente._id,
    }).populate("campo");
    res.json(prenotazioni);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const getTuttePrenotazioni = async (req, res) => {
  try {
    const prenotazioni = await Prenotazione.find()
      .populate("campo")
      .populate("utente", "nome email");
    res.json(prenotazioni);
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const deletePrenotazione = async (req, res) => {
  try {
    const prenotazione = await Prenotazione.findById(req.params.id);
    if (!prenotazione) {
      return res.status(404).json({ messaggio: "Prenotazione non trovata" });
    }

    const eSua = prenotazione.utente.toString() === req.utente._id;
    const eGestore = req.utente.ruolo === "gestore";

    if (!eSua && !eGestore) {
      return res
        .status(403)
        .json({ messaggio: "Non puoi annullare questa prenotazione" });
    }

    await Prenotazione.findByIdAndDelete(req.params.id);

    req.io.emit("prenotazioni-aggiornate");

    res.json({ messaggio: "Prenotazione annullata" });
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

module.exports = {
  getOreOccupate,
  createPrenotazione,
  getMiePrenotazioni,
  getTuttePrenotazioni,
  deletePrenotazione,
};
