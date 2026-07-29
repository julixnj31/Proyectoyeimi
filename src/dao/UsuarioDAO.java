package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Usuario;

public class UsuarioDAO {

    public List<Usuario> listar() throws SQLException {
        List<Usuario> lista = new ArrayList<>();
        String sql = "SELECT u.*, r.nombre AS rol_nombre, e.nombre AS empresa_nombre "
                + "FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol "
                + "JOIN empresas e ON u.id_empresa = e.id_empresa ORDER BY u.nombre";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) lista.add(mapper(rs));
        }
        return lista;
    }

    public Usuario buscar(int id) throws SQLException {
        String sql = "SELECT u.*, r.nombre AS rol_nombre, e.nombre AS empresa_nombre "
                + "FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol "
                + "JOIN empresas e ON u.id_empresa = e.id_empresa WHERE u.id_usuario = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) return mapper(rs);
            }
        }
        return null;
    }

    public Usuario buscarPorDocumento(String documento) throws SQLException {
        String sql = "{CALL sp_buscar_usuario(?)}";
        try (Connection c = conexion.ConexionBD.getConnection();
             CallableStatement cs = c.prepareCall(sql)) {
            cs.setString(1, documento);
            try (ResultSet rs = cs.executeQuery()) {
                if (rs.next()) {
                    Usuario u = new Usuario();
                    u.setIdUsuario(rs.getInt("id_usuario"));
                    u.setNombre(rs.getString("nombre"));
                    u.setApellido(rs.getString("apellido"));
                    u.setDocumento(rs.getString("documento"));
                    u.setCorreo(rs.getString("correo"));
                    u.setTelefono(rs.getString("telefono"));
                    u.setPassword(rs.getString("password"));
                    u.setEstado(rs.getString("estado"));
                    u.setFechaRegistro(rs.getString("fecha_registro"));
                    u.setIdRol(rs.getInt("id_rol"));
                    u.setIdEmpresa(rs.getInt("id_empresa"));
                    u.setUltimoAcceso(rs.getString("ultimo_acceso"));
                    return u;
                }
            }
        }
        return null;
    }

    public Usuario login(String correo, String password) throws SQLException {
        String sql = "SELECT u.*, r.nombre AS rol_nombre, e.nombre AS empresa_nombre "
                + "FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol "
                + "JOIN empresas e ON u.id_empresa = e.id_empresa WHERE u.correo = ? AND u.estado = 'Activo'";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, correo);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    Usuario u = mapper(rs);
                    if (u.getPassword().equals(password)) return u;
                }
            }
        }
        return null;
    }

    public void insertar(Usuario u) throws SQLException {
        String sql = "INSERT INTO usuarios (nombre, apellido, documento, correo, telefono, password, estado, id_rol, id_empresa) VALUES (?,?,?,?,?,?,?,?,?)";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, u.getNombre());
            ps.setString(2, u.getApellido());
            ps.setString(3, u.getDocumento());
            ps.setString(4, u.getCorreo());
            ps.setString(5, u.getTelefono());
            ps.setString(6, u.getPassword());
            ps.setString(7, u.getEstado());
            ps.setInt(8, u.getIdRol());
            ps.setInt(9, u.getIdEmpresa());
            ps.executeUpdate();
        }
    }

    public void actualizar(Usuario u) throws SQLException {
        String sql = "UPDATE usuarios SET nombre=?, apellido=?, documento=?, correo=?, telefono=?, estado=?, id_rol=?, id_empresa=? WHERE id_usuario=?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, u.getNombre());
            ps.setString(2, u.getApellido());
            ps.setString(3, u.getDocumento());
            ps.setString(4, u.getCorreo());
            ps.setString(5, u.getTelefono());
            ps.setString(6, u.getEstado());
            ps.setInt(7, u.getIdRol());
            ps.setInt(8, u.getIdEmpresa());
            ps.setInt(9, u.getIdUsuario());
            ps.executeUpdate();
        }
    }

    public void eliminar(int id) throws SQLException {
        String sql = "DELETE FROM usuarios WHERE id_usuario = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }

    public void actualizarUltimoAcceso(int id) throws SQLException {
        String sql = "UPDATE usuarios SET ultimo_acceso = NOW() WHERE id_usuario = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }

    private Usuario mapper(ResultSet rs) throws SQLException {
        Usuario u = new Usuario();
        u.setIdUsuario(rs.getInt("id_usuario"));
        u.setNombre(rs.getString("nombre"));
        u.setApellido(rs.getString("apellido"));
        u.setDocumento(rs.getString("documento"));
        u.setCorreo(rs.getString("correo"));
        u.setTelefono(rs.getString("telefono"));
        u.setPassword(rs.getString("password"));
        u.setEstado(rs.getString("estado"));
        u.setFechaRegistro(rs.getString("fecha_registro"));
        u.setIdRol(rs.getInt("id_rol"));
        u.setIdEmpresa(rs.getInt("id_empresa"));
        u.setUltimoAcceso(rs.getString("ultimo_acceso"));
        try { u.setNombreRol(rs.getString("rol_nombre")); } catch (Exception ignored) {}
        try { u.setNombreEmpresa(rs.getString("empresa_nombre")); } catch (Exception ignored) {}
        return u;
    }
}