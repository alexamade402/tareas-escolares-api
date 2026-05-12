const pool = require("../config/db");

const obtenerTareas = async (req, res) => {

    try {

        const [tareas] = await pool.query(
            "SELECT * FROM tareas"
        );

        res.json(tareas);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error obteniendo tareas"
        });

    }

};

const crearTarea = async (req, res) => {

    try {

        const {
            titulo,
            descripcion,
            materia,
            fechaEntrega,
            estado
        } = req.body;

        const [resultado] = await pool.query(

            `INSERT INTO tareas
            (titulo, descripcion, materia, fechaEntrega, estado)
            VALUES (?, ?, ?, ?, ?)`,

            [
                titulo,
                descripcion,
                materia,
                fechaEntrega,
                estado
            ]

        );

        res.status(201).json({
            mensaje: "Tarea creada",
            id: resultado.insertId
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error creando tarea"
        });

    }

};

const actualizarTarea = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            titulo,
            descripcion,
            materia,
            fechaEntrega,
            estado
        } = req.body;

        await pool.query(

            `UPDATE tareas
            SET titulo = ?,
                descripcion = ?,
                materia = ?,
                fechaEntrega = ?,
                estado = ?
            WHERE id = ?`,

            [
                titulo,
                descripcion,
                materia,
                fechaEntrega,
                estado,
                id
            ]

        );

        res.json({
            mensaje: "Tarea actualizada"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error actualizando tarea"
        });

    }

};
const eliminarTarea = async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            "DELETE FROM tareas WHERE id = ?",
            [id]
        );

        res.json({
            mensaje: "Tarea eliminada"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error eliminando tarea"
        });

    }

};

module.exports = {
    obtenerTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};