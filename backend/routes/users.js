const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// GET - Récupérer tous les utilisateurs
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Créer un utilisateur
router.post("/register", async (req, res) => {
  try {
    const { nom, email, motDePasse } = req.body;
    const hash = await bcrypt.hash(motDePasse, 10);
    const user = new User({ nom, email, motDePasse: hash });
    await user.save();
    res.status(201).json({ message: "✅ Utilisateur créé !" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST - Login
router.post("/login", async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
    const valid = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!valid) return res.status(401).json({ message: "Mot de passe incorrect" });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;