// BLOC 1: Import Mongoose
const mongoose = require("mongoose");

// BLOC 2: Définition du schéma des tâches
const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
});

// BLOC 3: Création et exportation du modèle
module.exports = mongoose.model("Task", TaskSchema);


