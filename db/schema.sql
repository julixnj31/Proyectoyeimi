-- ============================================================
-- Sistema de Gestión de Seguridad Informática
-- Esquema completo: tablas, vistas, procedimientos y datos seed
-- MySQL 8.x
-- ============================================================

CREATE DATABASE IF NOT EXISTS seguridad_informatica
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE seguridad_informatica;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS cumplimiento_normativas;
DROP TABLE IF EXISTS auditorias;
DROP TABLE IF EXISTS normativas;
DROP TABLE IF EXISTS reportes;
DROP TABLE IF EXISTS alertas;
DROP TABLE IF EXISTS incidentes;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS empresas;
DROP TABLE IF EXISTS tipos_incidente;
DROP TABLE IF EXISTS roles;
DROP VIEW IF EXISTS vw_alertas_activas;
DROP VIEW IF EXISTS vw_incidentes;
DROP VIEW IF EXISTS vw_reportes;
DROP PROCEDURE IF EXISTS sp_buscar_usuario;
DROP PROCEDURE IF EXISTS sp_incidentes_criticos;
DROP PROCEDURE IF EXISTS sp_listar_incidentes;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- TABLAS
-- ============================================================

CREATE TABLE roles (
  id_rol       INT AUTO_INCREMENT PRIMARY KEY,
  nombre       VARCHAR(50)  NOT NULL UNIQUE,
  descripcion  VARCHAR(255) NULL
) ENGINE=InnoDB;

CREATE TABLE tipos_incidente (
  id_tipo      INT AUTO_INCREMENT PRIMARY KEY,
  nombre       VARCHAR(80)  NOT NULL UNIQUE,
  descripcion  VARCHAR(255) NULL
) ENGINE=InnoDB;

CREATE TABLE empresas (
  id_empresa  INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(150) NOT NULL,
  nit         VARCHAR(20)  NOT NULL UNIQUE,
  direccion   VARCHAR(255) NULL,
  ciudad      VARCHAR(100) NULL,
  telefono    VARCHAR(20)  NULL,
  correo      VARCHAR(120) NULL,
  estado      VARCHAR(20)  NOT NULL DEFAULT 'Activa',
  pagina_web  VARCHAR(150) NULL
) ENGINE=InnoDB;

CREATE TABLE usuarios (
  id_usuario     INT AUTO_INCREMENT PRIMARY KEY,
  id_rol         INT NOT NULL,
  id_empresa     INT NULL,
  nombre         VARCHAR(80)  NOT NULL,
  apellido       VARCHAR(80)  NOT NULL,
  documento      VARCHAR(20)  NOT NULL UNIQUE,
  correo         VARCHAR(120) NOT NULL UNIQUE,
  password       VARCHAR(255) NOT NULL,
  telefono       VARCHAR(20)  NULL,
  estado         VARCHAR(20)  NOT NULL DEFAULT 'Activo',
  fecha_registro DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ultimo_acceso  DATETIME     NULL,
  CONSTRAINT fk_usuario_rol     FOREIGN KEY (id_rol)     REFERENCES roles (id_rol),
  CONSTRAINT fk_usuario_empresa FOREIGN KEY (id_empresa) REFERENCES empresas (id_empresa)
) ENGINE=InnoDB;

CREATE TABLE incidentes (
  id_incidente   INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario     INT NOT NULL,
  id_tipo        INT NOT NULL,
  titulo         VARCHAR(200) NOT NULL,
  descripcion    TEXT NULL,
  nivel_riesgo   VARCHAR(20)  NOT NULL DEFAULT 'Medio',
  prioridad      VARCHAR(20)  NOT NULL DEFAULT 'Media',
  estado         VARCHAR(20)  NOT NULL DEFAULT 'Abierto',
  fecha_reporte  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_incidente_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios (id_usuario),
  CONSTRAINT fk_incidente_tipo    FOREIGN KEY (id_tipo)    REFERENCES tipos_incidente (id_tipo)
) ENGINE=InnoDB;

CREATE TABLE alertas (
  id_alerta        INT AUTO_INCREMENT PRIMARY KEY,
  id_incidente     INT NOT NULL,
  tipo             VARCHAR(80)  NOT NULL,
  descripcion      TEXT NULL,
  estado           VARCHAR(20)  NOT NULL DEFAULT 'Activa',
  fecha_generacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_atencion   DATETIME     NULL,
  CONSTRAINT fk_alerta_incidente FOREIGN KEY (id_incidente) REFERENCES incidentes (id_incidente)
) ENGINE=InnoDB;

CREATE TABLE reportes (
  id_reporte        INT AUTO_INCREMENT PRIMARY KEY,
  id_incidente      INT NOT NULL,
  id_usuario        INT NOT NULL,
  titulo            VARCHAR(200) NOT NULL,
  formato           VARCHAR(20)  NOT NULL DEFAULT 'PDF',
  observaciones     TEXT NULL,
  estado            VARCHAR(20)  NOT NULL DEFAULT 'Pendiente',
  fecha_generacion  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_reporte_incidente FOREIGN KEY (id_incidente) REFERENCES incidentes (id_incidente),
  CONSTRAINT fk_reporte_usuario   FOREIGN KEY (id_usuario)   REFERENCES usuarios (id_usuario)
) ENGINE=InnoDB;

CREATE TABLE normativas (
  id_normativa      INT AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(150) NOT NULL,
  descripcion       TEXT NULL,
  fecha_publicacion DATE NULL
) ENGINE=InnoDB;

CREATE TABLE auditorias (
  id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario   INT NOT NULL,
  accion       VARCHAR(100) NOT NULL,
  detalle      VARCHAR(500) NULL,
  fecha        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_auditoria_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios (id_usuario)
) ENGINE=InnoDB;

CREATE TABLE cumplimiento_normativas (
  id_cumplimiento INT AUTO_INCREMENT PRIMARY KEY,
  id_normativa    INT NOT NULL,
  id_auditoria    INT NOT NULL,
  estado          VARCHAR(30)  NOT NULL DEFAULT 'En revision',
  fecha_revision  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  observaciones   VARCHAR(500) NULL,
  CONSTRAINT fk_cumplimiento_normativa FOREIGN KEY (id_normativa) REFERENCES normativas (id_normativa),
  CONSTRAINT fk_cumplimiento_auditoria FOREIGN KEY (id_auditoria) REFERENCES auditorias (id_auditoria)
) ENGINE=InnoDB;

-- ============================================================
-- VISTAS
-- ============================================================

CREATE OR REPLACE VIEW vw_incidentes AS
SELECT
  i.id_incidente,
  i.titulo,
  i.descripcion,
  i.nivel_riesgo,
  i.prioridad,
  i.estado,
  i.fecha_reporte,
  t.nombre AS tipo_incidente,
  u.id_usuario,
  u.nombre,
  u.apellido,
  e.nombre AS empresa
FROM incidentes i
JOIN tipos_incidente t ON i.id_tipo = t.id_tipo
JOIN usuarios u ON i.id_usuario = u.id_usuario
LEFT JOIN empresas e ON u.id_empresa = e.id_empresa;

CREATE OR REPLACE VIEW vw_alertas_activas AS
SELECT
  a.id_alerta,
  a.tipo,
  a.descripcion,
  a.estado,
  a.fecha_generacion,
  i.titulo AS incidente_titulo,
  i.nivel_riesgo
FROM alertas a
JOIN incidentes i ON a.id_incidente = i.id_incidente
WHERE a.estado = 'Activa';

CREATE OR REPLACE VIEW vw_reportes AS
SELECT
  r.id_reporte,
  r.titulo,
  r.formato,
  r.observaciones,
  r.estado,
  r.fecha_generacion,
  i.titulo AS incidente,
  u.nombre,
  u.apellido
FROM reportes r
JOIN incidentes i ON r.id_incidente = i.id_incidente
JOIN usuarios u ON r.id_usuario = u.id_usuario;

-- ============================================================
-- PROCEDIMIENTOS ALMACENADOS
-- ============================================================

DELIMITER $$

CREATE PROCEDURE sp_buscar_usuario(IN p_documento VARCHAR(20))
BEGIN
  SELECT *
  FROM usuarios
  WHERE documento = p_documento;
END$$

CREATE PROCEDURE sp_incidentes_criticos()
BEGIN
  SELECT *
  FROM incidentes
  WHERE nivel_riesgo = 'Critico';
END$$

CREATE PROCEDURE sp_listar_incidentes()
BEGIN
  SELECT *
  FROM vw_incidentes
  ORDER BY fecha_reporte DESC;
END$$

DELIMITER ;

-- ============================================================
-- DATOS SEED
-- ============================================================

INSERT INTO roles (id_rol, nombre, descripcion) VALUES
  (1, 'Administrador', 'Acceso total al sistema'),
  (2, 'Usuario', 'Acceso estandar de operacion');

INSERT INTO tipos_incidente (id_tipo, nombre, descripcion) VALUES
  (1, 'Malware', 'Software malicioso instalado en equipos'),
  (2, 'Phishing', 'Suplantacion de identidad via correo'),
  (3, 'Acceso no autorizado', 'Ingreso indebido a sistemas o redes'),
  (4, 'Fuga de datos', 'Exposicion no autorizada de informacion'),
  (5, 'Denegacion de servicio', 'Ataque DoS/DDoS a servicios'),
  (6, 'Ingenieria social', 'Manipulacion de personas para obtener datos');

INSERT INTO empresas (id_empresa, nombre, nit, direccion, ciudad, telefono, correo, estado, pagina_web) VALUES
  (1, 'SENA', '900000001', 'Cra 30 # 5-33', 'Bogota', '6012345678', 'contacto@sena.edu.co', 'Activa', 'https://www.sena.edu.co'),
  (2, 'Bancolombia', '800000002', 'Calle 7 # 33-20', 'Medellin', '6045100000', 'servicio@bancolombia.com', 'Activa', 'https://www.bancolombia.com'),
  (3, 'Ecopetrol', '830000003', 'Cra 13 # 36-24', 'Bogota', '6012345000', 'info@ecopetrol.com', 'Activa', 'https://www.ecopetrol.com'),
  (4, 'Claro', '900000004', 'Av. El Dorado # 60-10', 'Bogota', '6014000000', 'atencion@claro.com.co', 'Activa', 'https://www.claro.com.co'),
  (5, 'Exito', '800000005', 'Cra 48 # 32-20', 'Medellin', '6043050000', 'servicio@exito.com', 'Activa', 'https://www.exito.com'),
  (6, 'Universidad Industrial de Santander', '900000006', 'Cra 27 # 9-11', 'Bucaramanga', '6076344000', 'info@uis.edu.co', 'Activa', 'https://www.uis.edu.co');

INSERT INTO usuarios (id_usuario, id_rol, id_empresa, nombre, apellido, documento, correo, password, telefono, estado) VALUES
  (1, 1, 1, 'Julian', 'Rodriguez', '1000000001', 'julian@sena.edu.co', '$2a$10$mZOPTzDE5u8D8eFGuxSlWujeheuY4lUmUOVRktLfCo9hntijqM8rS', '3001112233', 'Activo'),
  (2, 2, 2, 'Laura', 'Gomez', '1000000002', 'laura@bancolombia.com', '$2a$10$mZOPTzDE5u8D8eFGuxSlWujeheuY4lUmUOVRktLfCo9hntijqM8rS', '3002223344', 'Activo'),
  (3, 2, 3, 'Carlos', 'Martinez', '1000000003', 'carlos@ecopetrol.com', '$2a$10$mZOPTzDE5u8D8eFGuxSlWujeheuY4lUmUOVRktLfCo9hntijqM8rS', '3003334455', 'Activo'),
  (4, 2, 4, 'Andrea', 'Lopez', '1000000004', 'andrea@claro.com.co', '$2a$10$mZOPTzDE5u8D8eFGuxSlWujeheuY4lUmUOVRktLfCo9hntijqM8rS', '3004445566', 'Activo'),
  (5, 2, 5, 'Miguel', 'Torres', '1000000005', 'miguel@exito.com', '$2a$10$mZOPTzDE5u8D8eFGuxSlWujeheuY4lUmUOVRktLfCo9hntijqM8rS', '3005556677', 'Activo'),
  (6, 2, 6, 'Sara', 'Perez', '1000000006', 'sara@uis.edu.co', '$2a$10$mZOPTzDE5u8D8eFGuxSlWujeheuY4lUmUOVRktLfCo9hntijqM8rS', '3006667788', 'Activo');

INSERT INTO incidentes (id_incidente, id_usuario, id_tipo, titulo, descripcion, nivel_riesgo, prioridad, estado, fecha_reporte) VALUES
  (1, 2, 1, 'Ransomware en equipo financiero', 'Equipo del area de tesoreria cifrado por ransomware. No se detecto copia de seguridad reciente.', 'Critico', 'Alta', 'Abierto', '2026-07-01 09:15:00'),
  (2, 3, 2, 'Campaña de phishing a nomina', 'Correos fraudulentos solicitando claves de acceso al portal de empleados.', 'Alto', 'Alta', 'En Proceso', '2026-07-03 14:30:00'),
  (3, 4, 3, 'Acceso no autorizado a VPN', 'Intentos de ingreso a la VPN corporativa desde direcciones desconocidas.', 'Alto', 'Media', 'Abierto', '2026-07-10 11:00:00'),
  (4, 5, 4, 'Fuga de datos de clientes', 'Base de datos de clientes expuesta temporalmente por error de configuracion.', 'Critico', 'Alta', 'Cerrado', '2026-07-15 16:45:00'),
  (5, 6, 5, 'DoS a plataforma academica', 'Servidor de matricula saturado por trafico malicioso.', 'Medio', 'Media', 'En Proceso', '2026-07-20 08:20:00'),
  (6, 2, 6, 'Suplantacion de identidad por telefono', 'Llamadas solicitando datos bancarios a nombre del banco.', 'Medio', 'Baja', 'Abierto', '2026-07-25 10:05:00'),
  (7, 3, 1, 'Adware en equipos de planta', 'Software publicitario no autorizado en estaciones de produccion.', 'Bajo', 'Baja', 'Cerrado', '2026-07-28 13:40:00');

INSERT INTO alertas (id_alerta, id_incidente, tipo, descripcion, estado, fecha_generacion) VALUES
  (1, 1, 'Critica', 'Incidente con nivel de riesgo critico sin atender.', 'Activa', '2026-07-01 09:20:00'),
  (2, 2, 'Alta', 'Ataque de phishing reportado por varios empleados.', 'Activa', '2026-07-03 14:45:00'),
  (3, 3, 'Alta', 'Intentos repetidos de acceso no autorizado.', 'Activa', '2026-07-10 11:15:00'),
  (4, 4, 'Critica', 'Fuga de datos confirmada.', 'Atendida', '2026-07-15 16:50:00'),
  (5, 5, 'Media', 'Saturacion de servicio detectada.', 'Atendida', '2026-07-20 08:30:00'),
  (6, 6, 'Media', 'Reporte de suplantacion de identidad.', 'Activa', '2026-07-25 10:10:00');

INSERT INTO reportes (id_reporte, id_incidente, id_usuario, titulo, formato, observaciones, estado) VALUES
  (1, 1, 1, 'Reporte de incidente ransomware', 'PDF', 'Se requiere evaluacion de ciberseguridad completa.', 'Generado'),
  (2, 4, 1, 'Analisis de fuga de datos', 'Excel', 'Detalle de registros comprometidos.', 'Enviado'),
  (3, 2, 1, 'Informe de campana phishing', 'PDF', 'Recomendaciones de concientizacion.', 'Pendiente'),
  (4, 5, 1, 'Reporte de disponibilidad', 'Word', 'Metricas de tiempo de respuesta.', 'Generado');

INSERT INTO normativas (id_normativa, nombre, descripcion, fecha_publicacion) VALUES
  (1, 'ISO 27001', 'Sistema de gestion de seguridad de la informacion.', '2013-10-01'),
  (2, 'Ley 1581 de 2012', 'Proteccion de datos personales en Colombia.', '2012-10-17'),
  (3, 'ISO 31000', 'Gestion de riesgos organizacional.', '2018-02-15'),
  (4, 'ISO 22301', 'Continuidad del negocio.', '2019-10-01'),
  (5, 'Decreto 1074 de 2015', 'Reglamentacion del comercio electronico y datos.', '2015-05-26');

INSERT INTO auditorias (id_auditoria, id_usuario, accion, detalle, fecha) VALUES
  (1, 1, 'Inicio de sesion', 'Acceso registrado desde IP local.', '2026-08-01 08:00:00'),
  (2, 1, 'Actualizacion de incidente', 'Cambio de estado del incidente 2 a En Proceso.', '2026-08-02 10:30:00'),
  (3, 1, 'Generacion de reporte', 'Reporte 1 generado en PDF.', '2026-08-03 15:00:00'),
  (4, 1, 'Revision de normativa', 'Auditoria interna de cumplimiento ISO 27001.', '2026-08-04 09:45:00');

INSERT INTO cumplimiento_normativas (id_cumplimiento, id_normativa, id_auditoria, estado, fecha_revision, observaciones) VALUES
  (1, 1, 4, 'Conforme', '2026-08-04 10:00:00', 'Controles implementados satisfactoriamente.'),
  (2, 2, 4, 'En revision', '2026-08-04 10:10:00', 'Pendiente actualizar politicas de tratamiento de datos.'),
  (3, 3, 4, 'Conforme', '2026-08-04 10:20:00', 'Matriz de riesgos actualizada.');
