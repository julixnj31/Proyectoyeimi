package dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import modelo.Empresa;

public class EmpresaDAO {

    public List<Empresa> listar() throws SQLException {
        List<Empresa> lista = new ArrayList<>();
        String sql = "SELECT * FROM empresas ORDER BY nombre";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) lista.add(mapper(rs));
        }
        return lista;
    }

    public Empresa buscar(int id) throws SQLException {
        String sql = "SELECT * FROM empresas WHERE id_empresa = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) return mapper(rs);
            }
        }
        return null;
    }

    public void insertar(Empresa e) throws SQLException {
        String sql = "INSERT INTO empresas (nombre, nit, direccion, ciudad, telefono, correo, estado, pagina_web) VALUES (?,?,?,?,?,?,?,?)";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, e.getNombre());
            ps.setString(2, e.getNit());
            ps.setString(3, e.getDireccion());
            ps.setString(4, e.getCiudad());
            ps.setString(5, e.getTelefono());
            ps.setString(6, e.getCorreo());
            ps.setString(7, e.getEstado());
            ps.setString(8, e.getPaginaWeb());
            ps.executeUpdate();
        }
    }

    public void actualizar(Empresa e) throws SQLException {
        String sql = "UPDATE empresas SET nombre=?, nit=?, direccion=?, ciudad=?, telefono=?, correo=?, estado=?, pagina_web=? WHERE id_empresa=?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, e.getNombre());
            ps.setString(2, e.getNit());
            ps.setString(3, e.getDireccion());
            ps.setString(4, e.getCiudad());
            ps.setString(5, e.getTelefono());
            ps.setString(6, e.getCorreo());
            ps.setString(7, e.getEstado());
            ps.setString(8, e.getPaginaWeb());
            ps.setInt(9, e.getIdEmpresa());
            ps.executeUpdate();
        }
    }

    public void eliminar(int id) throws SQLException {
        String sql = "DELETE FROM empresas WHERE id_empresa = ?";
        try (Connection c = conexion.ConexionBD.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }

    private Empresa mapper(ResultSet rs) throws SQLException {
        Empresa e = new Empresa();
        e.setIdEmpresa(rs.getInt("id_empresa"));
        e.setNombre(rs.getString("nombre"));
        e.setNit(rs.getString("nit"));
        e.setDireccion(rs.getString("direccion"));
        e.setCiudad(rs.getString("ciudad"));
        e.setTelefono(rs.getString("telefono"));
        e.setCorreo(rs.getString("correo"));
        e.setEstado(rs.getString("estado"));
        e.setPaginaWeb(rs.getString("pagina_web"));
        return e;
    }
}