const express = require("express");
const router = express.Router();

const {
    obtenerTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
} = require("../controllers/tareasController");

const validarTarea = require("../middlewares/validarTarea");

router.get("/", obtenerTareas);
router.post("/", validarTarea, crearTarea);
router.put("/:id", validarTarea, actualizarTarea);
router.delete("/:id", eliminarTarea);

module.exports = router;