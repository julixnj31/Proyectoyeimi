package controller;

import dao.*;
import io.javalin.Javalin;

public class DashboardController {

    public DashboardController(Javalin app) {
        app.get("/api/dashboard", ctx -> {
            IncidenteDAO iDao = new IncidenteDAO();
            AlertaDAO aDao = new AlertaDAO();
            UsuarioDAO uDao = new UsuarioDAO();
            EmpresaDAO eDao = new EmpresaDAO();

            var totalIncidentes = iDao.listar().size();
            var criticos = iDao.listarCriticos().size();
            var alertasActivas = aDao.listarActivas().size();
            var totalUsuarios = uDao.listar().size();
            var totalEmpresas = eDao.listar().size();

            String json = "{"
                    + "\"totalIncidentes\":" + totalIncidentes + ","
                    + "\"incidentesCriticos\":" + criticos + ","
                    + "\"alertasActivas\":" + alertasActivas + ","
                    + "\"totalUsuarios\":" + totalUsuarios + ","
                    + "\"totalEmpresas\":" + totalEmpresas
                    + "}";
            ctx.json(json);
        });
    }
}