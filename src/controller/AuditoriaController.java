package controller;

import com.google.gson.Gson;
import dao.AuditoriaDAO;
import io.javalin.Javalin;

public class AuditoriaController {
    private final AuditoriaDAO dao = new AuditoriaDAO();
    private final Gson gson = new Gson();

    public AuditoriaController(Javalin app) {
        app.get("/api/auditorias", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });
    }
}