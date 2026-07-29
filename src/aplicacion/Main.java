package aplicacion;

import conexion.ConexionBD;
import java.sql.Connection;

public class Main {

    public static void main(String[] args) {
        try (Connection conn = ConexionBD.getConnection()) {
            System.out.println("Conexion exitosa a MySQL");
        } catch (Exception e) {
            System.err.println("Error de conexion: " + e.getMessage());
        }
    }
}