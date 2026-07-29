package controller;

import com.google.gson.Gson;
import dao.TipoIncidenteDAO;
import io.javalin.Javalin;

public class TipoIncidenteController {
    private final TipoIncidenteDAO dao = new TipoIncidenteDAO();
    private final Gson gson = new Gson();

    public TipoIncidenteController(Javalin app) {
        app.get("/api/tipos-incidente", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });
    }
}