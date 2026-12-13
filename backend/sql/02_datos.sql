USE ferreteria_jsj;

SET NAMES utf8mb4;

INSERT INTO productos (nombre, categoria, precio, stock, imagen) VALUES
('Bolsa de Cemento Portland 50kg', 'Construcción', 12500, 30, 'https://media.falabella.com/sodimacAR/103507X_1/w=1160'),
('Martillo Galponero Cabo de Madera', 'Herramientas', 14800, 15, 'https://www.abrafersrl.com.ar/wp-content/uploads/991540.jpg'),
('Taladro Percutor 650W', 'Herramientas', 89000, 4, 'https://www.abrafersrl.com.ar/wp-content/uploads/HD650K.jpg'),
('Pintura Látex Interior Blanco 20L', 'Pintura', 64000, 8, 'https://prestigio.vtexassets.com/arquivos/ids/225389-800-800?v=639204078597800000&width=800&height=800&aspect=true'),
('Grifería Monocomando Cocina', 'Sanitarios', 45000, 12, 'https://www.deplano.com.ar/28394-large_default/venecia-cocina-mesada-monocomando-kloss-6.jpg'),
('Caja de Tornillos Autoperforantes x100', 'Sanitarios', 6500, 25, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW1PFbKik0zmGlhqnItgMJx0FYP3X7oaiRoSuM2L_EE8pBF_tEEO-7BA11&s=10');

-- Usuarios iniciales (claves: admin123, vendedor123, cliente123)
INSERT INTO usuarios (nombre, email, contrasena, rol) VALUES
('Administrador JSJ', 'admin@jsj.com', '$2b$10$HpbVPbipBfFN90RpH5UGMOaIHGFxsMFKDFL0P6W9aAuCsxv94jsWy', 'administrador'),
('Vendedor JSJ', 'vendedor@jsj.com', '$2b$10$UyuJOaEguAtoNkpDPktrneYgKfgV5Bk.4qRSWuWFKGMwlQWv1/UIC', 'vendedor'),
('Cliente JSJ', 'cliente@jsj.com', '$2b$10$Tmm/fhlpC5Lzu1QbQY/pS.Rk1nRA5oCNCy2dQ8N7Ik4i4Z/mwNEqG', 'cliente');