const express = require('express');
const router = express.Router();
const { Cita } = require('../conexion');

//listar cita 
router.get('/listarCitas', async (req, res) => {
    try {
        const citas = await Cita.findAll();

        res.render('pages/listarCitas', {
            citas: citas
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al consultar las citas');
    }
});
//insertar cita
router.get('/insertarCita', (req, res) => {
    res.render('pages/insertarCita');
});

router.post('/insertarCita', async (req, res) => {
    try {

        await Cita.create({
            nombreCliente: req.body.nombreCliente,
            telefono: req.body.telefono,
            servicio: req.body.servicio,
            fecha: req.body.fecha,
            hora: req.body.hora,
            precio: req.body.precio,
            estado: 'Pendiente'
        });

        res.redirect('/listarCitas');

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al registrar la cita');
    }
});
//modificar cita 
router.get('/modificarCita/:id', async (req, res) => {
    try {

        const cita = await Cita.findByPk(req.params.id);

        if (!cita) {
            return res.status(404).send('Cita no encontrada');
        }

        res.render('pages/modificarCita', {
            cita: cita
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al consultar la cita');
    }
});
router.post('/modificarCita/:id', async (req, res) => {
    try {

        const cita = await Cita.findByPk(req.params.id);

        if (!cita) {
            return res.status(404).send('Cita no encontrada');
        }

        await cita.update({
            nombreCliente: req.body.nombreCliente,
            telefono: req.body.telefono,
            servicio: req.body.servicio,
            fecha: req.body.fecha,
            hora: req.body.hora,
            precio: req.body.precio,
            estado: req.body.estado
        });

        res.redirect('/listarCitas');

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al modificar la cita');
    }
});

// Eliminar cita
router.post('/eliminarCita/:id', async (req, res) => {
    try {

        const cita = await Cita.findByPk(req.params.id);

        if (!cita) {
            return res.status(404).send('Cita no encontrada');
        }

        await cita.destroy();

        res.redirect('/listarCitas');

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al eliminar la cita');
    }
});

// Cambiar el estado de una cita
router.post('/cambiarEstado/:id', async (req, res) => {
    try {

        const cita = await Cita.findByPk(req.params.id);

        if (!cita) {
            return res.status(404).send('Cita no encontrada');
        }

        const estado = req.body.estado;

        const estadosPermitidos = [
            'Pendiente',
            'Finalizada',
            'Cancelada'
        ];

        if (!estadosPermitidos.includes(estado)) {
            return res.status(400).send('Estado no valido');
        }

        await cita.update({
            estado: estado
        });

        res.redirect('/listarCitas');

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al cambiar el estado');
    }
});
module.exports = router;
