require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.log("❌ Erreur MongoDB :", err));

const usersRoutes = require("./routes/users");
app.use("/api/users", usersRoutes);


app.use(express.static(path.join(__dirname, "../frontend/build")));
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});


app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});