package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.TipoIncidente;

public class TipoIncidenteDAO {

    public List<TipoIncidente> listar() throws SQLException {
        List<TipoIncidente> lista = new ArrayList<>();
        String sql = "SELECT * FROM tipos_incidente ORDER BY nombre";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                TipoIncidente t = new TipoIncidente();
                t.setIdTipo(rs.getInt("id_tipo"));
                t.setNombre(rs.getString("nombre"));
                t.setDescripcion(rs.getString("descripcion"));
                lista.add(t);
            }
        }
        return lista;
    }

    public TipoIncidente buscar(int id) throws SQLException {
        String sql = "SELECT * FROM tipos_incidente WHERE id_tipo = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    TipoIncidente t = new TipoIncidente();
                    t.setIdTipo(rs.getInt("id_tipo"));
                    t.setNombre(rs.getString("nombre"));
                    t.setDescripcion(rs.getString("descripcion"));
                    return t;
                }
            }
        }
        return null;
    }
}