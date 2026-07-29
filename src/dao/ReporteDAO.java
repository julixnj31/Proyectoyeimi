package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Reporte;

public class ReporteDAO {

    public List<Reporte> listar() throws SQLException {
        List<Reporte> lista = new ArrayList<>();
        String sql = "SELECT * FROM vw_reportes ORDER BY id_reporte DESC";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) lista.add(mapperVista(rs));
        }
        return lista;
    }

    public Reporte buscar(int id) throws SQLException {
        String sql = "SELECT r.*, u.nombre, u.apellido, i.titulo AS incidente_titulo "
                + "FROM reportes r JOIN usuarios u ON r.id_usuario = u.id_usuario "
                + "JOIN incidentes i ON r.id_incidente = i.id_incidente WHERE r.id_reporte = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    Reporte r = new Reporte();
                    r.setIdReporte(rs.getInt("id_reporte"));
                    r.setTitulo(rs.getString("titulo"));
                    r.setFechaGeneracion(rs.getString("fecha_generacion"));
                    r.setFormato(rs.getString("formato"));
                    r.setObservaciones(rs.getString("observaciones"));
                    r.setIdUsuario(rs.getInt("id_usuario"));
                    r.setIdIncidente(rs.getInt("id_incidente"));
                    r.setEstado(rs.getString("estado"));
                    r.setNombreUsuario(rs.getString("nombre") + " " + rs.getString("apellido"));
                    r.setIncidente(rs.getString("incidente_titulo"));
                    return r;
                }
            }
        }
        return null;
    }

    public void insertar(Reporte r) throws SQLException {
        String sql = "INSERT INTO reportes (titulo, fecha_generacion, formato, observaciones, id_usuario, id_incidente, estado) VALUES (?, CURDATE(), ?, ?, ?, ?, 'Pendiente')";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, r.getTitulo());
            ps.setString(2, r.getFormato());
            ps.setString(3, r.getObservaciones());
            ps.setInt(4, r.getIdUsuario());
            ps.setInt(5, r.getIdIncidente());
            ps.executeUpdate();
        }
    }

    private Reporte mapperVista(ResultSet rs) throws SQLException {
        Reporte r = new Reporte();
        r.setIdReporte(rs.getInt("id_reporte"));
        r.setTitulo(rs.getString("titulo"));
        r.setFormato(rs.getString("formato"));
        r.setEstado(rs.getString("estado"));
        r.setNombreUsuario(rs.getString("nombre") + " " + rs.getString("apellido"));
        r.setIncidente(rs.getString("incidente"));
        return r;
    }
}