const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");

const tareasRoutes = require("./routes/tareasRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {

  try {

    await pool.query(`
      CREATE TABLE IF NOT EXISTS tareas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(100) NOT NULL,
        descripcion TEXT NOT NULL,
        materia VARCHAR(100) NOT NULL,
        fechaEntrega DATE NOT NULL,
        estado ENUM('pendiente', 'en proceso', 'completada') NOT NULL
      )
    `);

    res.send("API funcionando correctamente y tabla creada");

  } catch (error) {

    console.log(error);

    res.status(500).send("Error conectando con MySQL");

  }

});

app.use("/api/tareas", tareasRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});