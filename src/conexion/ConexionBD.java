package conexion;

import java.io.InputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

public class ConexionBD {

    private static String URL;
    private static String USER;
    private static String PASSWORD;

    static {
        try (InputStream input = ConexionBD.class.getClassLoader()
                .getResourceAsStream("config.properties")) {
            Properties props = new Properties();
            props.load(input);
            URL = "jdbc:mysql://" + props.getProperty("db.host") + ":"
                    + props.getProperty("db.port") + "/"
                    + props.getProperty("db.name")
                    + "?useSSL=" + props.getProperty("db.useSSL")
                    + "&allowPublicKeyRetrieval=true"
                    + "&serverTimezone=" + props.getProperty("db.timezone");
            USER = props.getProperty("db.user");
            PASSWORD = props.getProperty("db.password");
        } catch (Exception e) {
            throw new RuntimeException("Error al cargar config.properties", e);
        }
    }

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }
}