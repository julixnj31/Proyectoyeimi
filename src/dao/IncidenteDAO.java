package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Incidente;

public class IncidenteDAO {

    public List<Incidente> listar() throws SQLException {
        List<Incidente> lista = new ArrayList<>();
        String sql = "SELECT * FROM vw_incidentes ORDER BY fecha_reporte DESC";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) lista.add(mapperVista(rs));
        }
        return lista;
    }

    public List<Incidente> listarCriticos() throws SQLException {
        List<Incidente> lista = new ArrayList<>();
        String sql = "{CALL sp_incidentes_criticos()}";
        try (Connection c = conexion.ConexionBD.getConnection();
             CallableStatement cs = c.prepareCall(sql);
             ResultSet rs = cs.executeQuery()) {
            while (rs.next()) {
                Incidente i = new Incidente();
                i.setIdIncidente(rs.getInt("id_incidente"));
                i.setTitulo(rs.getString("titulo"));
                i.setDescripcion(rs.getString("descripcion"));
                i.setFechaReporte(rs.getString("fecha_reporte"));
                i.setNivelRiesgo(rs.getString("nivel_riesgo"));
                i.setEstado(rs.getString("estado"));
                i.setIdUsuario(rs.getInt("id_usuario"));
                i.setIdTipo(rs.getInt("id_tipo"));
                i.setPrioridad(rs.getString("prioridad"));
                lista.add(i);
            }
        }
        return lista;
    }

    public List<Incidente> listarTodos() throws SQLException {
        List<Incidente> lista = new ArrayList<>();
        String sql = "{CALL sp_listar_incidentes()}";
        try (Connection c = conexion.ConexionBD.getConnection();
             CallableStatement cs = c.prepareCall(sql);
             ResultSet rs = cs.executeQuery()) {
            while (rs.next()) lista.add(mapperVista(rs));
        }
        return lista;
    }

    public Incidente buscar(int id) throws SQLException {
        String sql = "SELECT i.*, u.nombre, u.apellido, e.nombre AS empresa, t.nombre AS tipo_incidente "
                + "FROM incidentes i JOIN usuarios u ON i.id_usuario = u.id_usuario "
                + "JOIN empresas e ON u.id_empresa = e.id_empresa "
                + "JOIN tipos_incidente t ON i.id_tipo = t.id_tipo WHERE i.id_incidente = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) return mapperVista(rs);
            }
        }
        return null;
    }

    public void insertar(Incidente i) throws SQLException {
        String sql = "INSERT INTO incidentes (titulo, descripcion, nivel_riesgo, estado, id_usuario, id_tipo, prioridad) VALUES (?,?,?,?,?,?,?)";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, i.getTitulo());
            ps.setString(2, i.getDescripcion());
            ps.setString(3, i.getNivelRiesgo());
            ps.setString(4, "Abierto");
            ps.setInt(5, i.getIdUsuario());
            ps.setInt(6, i.getIdTipo());
            ps.setString(7, i.getPrioridad());
            ps.executeUpdate();
        }
    }

    public void actualizar(Incidente i) throws SQLException {
        String sql = "UPDATE incidentes SET titulo=?, descripcion=?, nivel_riesgo=?, estado=?, id_tipo=?, prioridad=? WHERE id_incidente=?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, i.getTitulo());
            ps.setString(2, i.getDescripcion());
            ps.setString(3, i.getNivelRiesgo());
            ps.setString(4, i.getEstado());
            ps.setInt(5, i.getIdTipo());
            ps.setString(6, i.getPrioridad());
            ps.setInt(7, i.getIdIncidente());
            ps.executeUpdate();
        }
    }

    public void eliminar(int id) throws SQLException {
        String sql = "DELETE FROM incidentes WHERE id_incidente = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }

    private Incidente mapperVista(ResultSet rs) throws SQLException {
        Incidente i = new Incidente();
        i.setIdIncidente(rs.getInt("id_incidente"));
        i.setTitulo(rs.getString("titulo"));
        i.setNivelRiesgo(rs.getString("nivel_riesgo"));
        i.setEstado(rs.getString("estado"));
        i.setPrioridad(rs.getString("prioridad"));
        i.setFechaReporte(rs.getString("fecha_reporte"));
        try { i.setNombreUsuario(rs.getString("nombre") + " " + rs.getString("apellido")); } catch (Exception ignored) {}
        try { i.setNombreEmpresa(rs.getString("empresa")); } catch (Exception ignored) {}
        try { i.setTipoIncidente(rs.getString("tipo_incidente")); } catch (Exception ignored) {}
        try { i.setDescripcion(rs.getString("descripcion")); } catch (Exception ignored) {}
        return i;
    }
}