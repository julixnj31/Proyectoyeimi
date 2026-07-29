package controller;

import com.google.gson.Gson;
import dao.RolesDAO;
import io.javalin.Javalin;

public class RolesController {
    private final RolesDAO dao = new RolesDAO();
    private final Gson gson = new Gson();

    public RolesController(Javalin app) {
        app.get("/api/roles", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });
    }
}