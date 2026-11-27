
CREATE DATABASE IF NOT EXISTS Barberia;

USE Barberia;

CREATE TABLE IF NOT EXISTS citas (
    idcita INT AUTO_INCREMENT PRIMARY KEY,
    nombreCliente VARCHAR(100) NOT NULL,
    telefono VARCHAR(15) NOT NULL,
    servicio VARCHAR(100) NOT NULL,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'Pendiente'
);
SELECT * FROM citas;
