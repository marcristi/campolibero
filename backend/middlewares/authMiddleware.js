const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ messaggio: "Token mancante" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.utente = decoded; //attacca i dati dell'utente alla richiesta: i controller successivi sapranno chi sta chiamando.
    next();
  } catch (errore) {
    return res.status(401).json({ messaggio: "Token non valido o scaduto" });
  }
};

const isGestore = (req, res, next) => {
  if (req.utente.ruolo !== "gestore") {
    return res
      .status(403)
      .json({ messaggio: "Operazione riservata al gestore" });
  }
  next();
};

module.exports = { verifyJWT, isGestore };
