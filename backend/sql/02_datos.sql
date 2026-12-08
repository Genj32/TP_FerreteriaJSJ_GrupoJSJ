USE ferreteria_jsj;

SET NAMES utf8mb4;

INSERT INTO productos (nombre, categoria, precio, stock, imagen) VALUES
('Bolsa de Cemento Portland 50kg', 'Construcción', 12500, 30, '/img/productos/cemento.png'),
('Martillo Galponero Cabo de Madera', 'Herramientas', 14800, 15, '/img/productos/martillo.png'),
('Taladro Percutor 650W', 'Herramientas', 89000, 4, '/img/productos/taladro.png'),
('Pintura Látex Interior Blanco 20L', 'Pintura', 64000, 8, '/img/productos/latex.png'),
('Grifería Monocomando Cocina', 'Sanitarios', 45000, 12, '/img/productos/griferia.png'),
('Caja de Tornillos Autoperforantes x100', 'Sanitarios', 6500, 25, '/img/productos/tornillos.png');

-- Usuarios iniciales (claves: admin123, vendedor123, cliente123)
INSERT INTO usuarios (nombre, email, contrasena, rol) VALUES
('Administrador JSJ', 'admin@jsj.com', '$2b$10$HpbVPbipBfFN90RpH5UGMOaIHGFxsMFKDFL0P6W9aAuCsxv94jsWy', 'administrador'),
('Vendedor JSJ', 'vendedor@jsj.com', '$2b$10$UyuJOaEguAtoNkpDPktrneYgKfgV5Bk.4qRSWuWFKGMwlQWv1/UIC', 'vendedor'),
('Cliente JSJ', 'cliente@jsj.com', '$2b$10$Tmm/fhlpC5Lzu1QbQY/pS.Rk1nRA5oCNCy2dQ8N7Ik4i4Z/mwNEqG', 'cliente');