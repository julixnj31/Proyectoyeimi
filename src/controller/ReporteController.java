package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.ReporteDAO;
import io.javalin.Javalin;
import modelo.Reporte;

public class ReporteController {
    private final ReporteDAO dao = new ReporteDAO();
    private final Gson gson = new Gson();

    public ReporteController(Javalin app) {
        app.get("/api/reportes", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });

        app.get("/api/reportes/{id}", ctx -> {
            var r = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (r != null) ctx.json(gson.toJson(r));
            else ctx.status(404).result("{\"error\":\"Reporte no encontrado\"}");
        });

        app.post("/api/reportes", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            Reporte r = new Reporte();
            r.setTitulo(body.get("titulo").getAsString());
            r.setFormato(body.get("formato").getAsString());
            r.setObservaciones(body.has("observaciones") ? body.get("observaciones").getAsString() : null);
            r.setIdUsuario(body.get("idUsuario").getAsInt());
            r.setIdIncidente(body.get("idIncidente").getAsInt());
            dao.insertar(r);
            ctx.status(201).result("{\"mensaje\":\"Reporte generado\"}");
        });
    }
}