const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { verifyJWT } = require("../middlewares/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/profilo", verifyJWT, (req, res) => {
  res.json(req.utente);
});

module.exports = router;
