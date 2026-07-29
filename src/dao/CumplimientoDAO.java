package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Cumplimiento;

public class CumplimientoDAO {

    public List<Cumplimiento> listar() throws SQLException {
        List<Cumplimiento> lista = new ArrayList<>();
        String sql = "SELECT c.*, n.nombre AS normativa_nombre "
                + "FROM cumplimiento_normativas c JOIN normativas n ON c.id_normativa = n.id_normativa "
                + "ORDER BY c.fecha_revision DESC";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Cumplimiento c = new Cumplimiento();
                c.setIdCumplimiento(rs.getInt("id_cumplimiento"));
                c.setEstado(rs.getString("estado"));
                c.setFechaRevision(rs.getString("fecha_revision"));
                c.setObservaciones(rs.getString("observaciones"));
                c.setIdNormativa(rs.getInt("id_normativa"));
                c.setIdAuditoria(rs.getInt("id_auditoria"));
                c.setNombreNormativa(rs.getString("normativa_nombre"));
                lista.add(c);
            }
        }
        return lista;
    }
}