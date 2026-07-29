package aplicacion;

import conexion.ConexionBD;
import controller.*;
import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

public class Main {

    public static void main(String[] args) {
        try {
            ConexionBD.getConnection().close();
            System.out.println("Base de datos conectada correctamente");
        } catch (Exception e) {
            System.err.println("Error de conexion: " + e.getMessage());
            return;
        }

        Javalin app = Javalin.create(config -> {
            config.staticFiles.add("/webapp", Location.CLASSPATH);
        }).start(8080);

        new LoginController(app);
        new DashboardController(app);
        new UsuarioController(app);
        new EmpresaController(app);
        new IncidenteController(app);
        new AlertaController(app);
        new ReporteController(app);
        new RolesController(app);
        new TipoIncidenteController(app);
        new AuditoriaController(app);

        System.out.println("Servidor iniciado en http://localhost:8080");
    }
}