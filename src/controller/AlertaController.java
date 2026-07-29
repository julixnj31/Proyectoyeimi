package controller;

import com.google.gson.Gson;
import dao.AlertaDAO;
import io.javalin.Javalin;

public class AlertaController {
    private final AlertaDAO dao = new AlertaDAO();
    private final Gson gson = new Gson();

    public AlertaController(Javalin app) {
        app.get("/api/alertas", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });

        app.get("/api/alertas/activas", ctx -> {
            ctx.json(gson.toJson(dao.listarActivas()));
        });

        app.get("/api/alertas/{id}", ctx -> {
            var a = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (a != null) ctx.json(gson.toJson(a));
            else ctx.status(404).result("{\"error\":\"Alerta no encontrada\"}");
        });

        app.put("/api/alertas/atender/{id}", ctx -> {
            dao.atender(Integer.parseInt(ctx.pathParam("id")));
            ctx.json("{\"mensaje\":\"Alerta atendida\"}");
        });
    }
}