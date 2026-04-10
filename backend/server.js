// BLOC 1: Import Dépendances
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// BLOC 2 : Configuration de l'application Express
dotenv.config();

const app = express();

// BLOC 3 : Configuration du middleware
app.use(cors());
app.use(express.json());

// BLOC 4 : Connexion à MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB Connection Failed:", err);
    process.exit(1); // Quitter le processus en cas d'échec
  }
};

// Appel de la fonction de connexion à la base de données
connectDB();

// BLOC 5 : Définition des Routes
const tasksRoutes = require("./routes/tasks");
app.use("/api/tasks", tasksRoutes);

// BLOC 6 : Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});