const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Utente = require("../models/Utente");

const register = async (req, res) => {
  try {
    const { nome, email, password } = req.body;

    if (!nome || !email || !password) {
      return res
        .status(400)
        .json({ messaggio: "Nome, email e password sono obbligatori" });
    }

    const esistente = await Utente.findOne({ email: email });
    if (esistente) {
      return res.status(409).json({ messaggio: "Email già registrata" });
    }

    const passwordCifrata = await bcrypt.hash(password, 10);

    const utente = await Utente.create({
      nome: nome,
      email: email,
      password: passwordCifrata,
    });

    res
      .status(201)
      .json({ messaggio: "Registrazione completata", id: utente._id });
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const utente = await Utente.findOne({ email: email });
    if (!utente) {
      return res.status(401).json({ messaggio: "Email o password sbagliate" });
    }

    const passwordGiusta = await bcrypt.compare(password, utente.password);
    if (!passwordGiusta) {
      return res.status(401).json({ messaggio: "Email o password sbagliate" });
    }

    const token = jwt.sign(
      { _id: utente._id, ruolo: utente.ruolo },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.json({
      token: token,
      utente: {
        _id: utente._id,
        nome: utente.nome,
        email: utente.email,
        ruolo: utente.ruolo,
      },
    });
  } catch (errore) {
    res
      .status(500)
      .json({ messaggio: "Errore del server", errore: errore.message });
  }
};

module.exports = { register, login };
