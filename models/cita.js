
const { DataTypes } = require('sequelize');

module.exports = (conexion) => {

    const Cita = conexion.define('cita', {

        idcita: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        nombreCliente: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        telefono: {
            type: DataTypes.STRING(15),
            allowNull: false
        },

        servicio: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        fecha: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },

        hora: {
            type: DataTypes.TIME,
            allowNull: false
        },

        precio: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },

        estado: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: 'Pendiente'
        }

    }, {
        tableName: 'citas',
        timestamps: false
    });

    return Cita;
};
