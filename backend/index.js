require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger");

const authRoutes = require("./routes/authRoutes");
const campoRoutes = require("./routes/campoRoutes");
const prenotazioneRoutes = require("./routes/prenotazioneRoutes");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  req.io = io;
  next();
});

io.on("connection", (socket) => {
  console.log("Nuovo client collegato:", socket.id);
});

app.get("/", (req, res) => {
  res.json({ messaggio: "Il server di CampoLibero funziona!" });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/auth", authRoutes);
app.use("/api/campi", campoRoutes);
app.use("/api/prenotazioni", prenotazioneRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connesso a MongoDB");
    server.listen(process.env.PORT || 3000, () => {
      console.log("Server avviato su http://localhost:" + process.env.PORT);
    });
  })
  .catch((errore) => {
    console.log("Errore di connessione a MongoDB:", errore.message);
  });
