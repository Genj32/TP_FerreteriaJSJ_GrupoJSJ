USE ferreteria_jsj;

SET NAMES utf8mb4;

INSERT INTO productos (nombre, categoria, precio, stock, imagen) VALUES
('Bolsa de Cemento Portland 50kg', 'Construcción', 12500, 30, '/img/productos/cemento.png'),
('Martillo Galponero Cabo de Madera', 'Herramientas', 14800, 15, '/img/productos/martillo.png'),
('Taladro Percutor 650W', 'Herramientas', 89000, 4, '/img/productos/taladro.png'),
('Pintura Látex Interior Blanco 20L', 'Pintura', 64000, 8, '/img/productos/latex.png'),
('Grifería Monocomando Cocina', 'Sanitarios', 45000, 12, '/img/productos/griferia.png'),
('Caja de Tornillos Autoperforantes x100', 'Sanitarios', 6500, 25, '/img/productos/tornillos.png');

-- Los usuarios NO se cargan acá: sus contraseñas van hasheadas (bcrypt)
-- y se crean con un script de Node en un paso posterior.
