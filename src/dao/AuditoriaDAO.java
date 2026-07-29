package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Auditoria;

public class AuditoriaDAO {

    public List<Auditoria> listar() throws SQLException {
        List<Auditoria> lista = new ArrayList<>();
        String sql = "SELECT a.*, u.nombre, u.apellido FROM auditorias a JOIN usuarios u ON a.id_usuario = u.id_usuario ORDER BY a.fecha DESC";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Auditoria a = new Auditoria();
                a.setIdAuditoria(rs.getInt("id_auditoria"));
                a.setFecha(rs.getString("fecha"));
                a.setAccion(rs.getString("accion"));
                a.setDetalle(rs.getString("detalle"));
                a.setIdUsuario(rs.getInt("id_usuario"));
                a.setNombreUsuario(rs.getString("nombre") + " " + rs.getString("apellido"));
                lista.add(a);
            }
        }
        return lista;
    }
}