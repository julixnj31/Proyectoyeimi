package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Normativa;

public class NormativaDAO {

    public List<Normativa> listar() throws SQLException {
        List<Normativa> lista = new ArrayList<>();
        String sql = "SELECT * FROM normativas ORDER BY nombre";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Normativa n = new Normativa();
                n.setIdNormativa(rs.getInt("id_normativa"));
                n.setNombre(rs.getString("nombre"));
                n.setDescripcion(rs.getString("descripcion"));
                n.setFechaPublicacion(rs.getString("fecha_publicacion"));
                lista.add(n);
            }
        }
        return lista;
    }
}