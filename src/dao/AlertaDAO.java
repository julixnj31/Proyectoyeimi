package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Alerta;

public class AlertaDAO {

    public List<Alerta> listarActivas() throws SQLException {
        List<Alerta> lista = new ArrayList<>();
        String sql = "SELECT * FROM vw_alertas_activas ORDER BY id_alerta DESC";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Alerta a = new Alerta();
                a.setIdAlerta(rs.getInt("id_alerta"));
                a.setTipo(rs.getString("tipo"));
                a.setEstado(rs.getString("estado"));
                a.setTituloIncidente(rs.getString("titulo"));
                a.setNivelRiesgo(rs.getString("nivel_riesgo"));
                lista.add(a);
            }
        }
        return lista;
    }

    public List<Alerta> listar() throws SQLException {
        List<Alerta> lista = new ArrayList<>();
        String sql = "SELECT a.*, i.titulo AS incidente_titulo, i.nivel_riesgo "
                + "FROM alertas a JOIN incidentes i ON a.id_incidente = i.id_incidente ORDER BY a.fecha_generacion DESC";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) lista.add(mapper(rs));
        }
        return lista;
    }

    public Alerta buscar(int id) throws SQLException {
        String sql = "SELECT a.*, i.titulo AS incidente_titulo, i.nivel_riesgo "
                + "FROM alertas a JOIN incidentes i ON a.id_incidente = i.id_incidente WHERE a.id_alerta = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) return mapper(rs);
            }
        }
        return null;
    }

    public void atender(int id) throws SQLException {
        String sql = "UPDATE alertas SET estado = 'Atendida', fecha_atencion = NOW() WHERE id_alerta = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }

    private Alerta mapper(ResultSet rs) throws SQLException {
        Alerta a = new Alerta();
        a.setIdAlerta(rs.getInt("id_alerta"));
        a.setTipo(rs.getString("tipo"));
        a.setDescripcion(rs.getString("descripcion"));
        a.setFechaGeneracion(rs.getString("fecha_generacion"));
        a.setEstado(rs.getString("estado"));
        a.setIdIncidente(rs.getInt("id_incidente"));
        a.setFechaAtencion(rs.getString("fecha_atencion"));
        try { a.setTituloIncidente(rs.getString("incidente_titulo")); } catch (Exception ignored) {}
        try { a.setNivelRiesgo(rs.getString("nivel_riesgo")); } catch (Exception ignored) {}
        return a;
    }
}