package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.IncidenteDAO;
import io.javalin.Javalin;
import modelo.Incidente;

public class IncidenteController {
    private final IncidenteDAO dao = new IncidenteDAO();
    private final Gson gson = new Gson();

    public IncidenteController(Javalin app) {
        app.get("/api/incidentes", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });

        app.get("/api/incidentes/todos", ctx -> {
            ctx.json(gson.toJson(dao.listarTodos()));
        });

        app.get("/api/incidentes/criticos", ctx -> {
            ctx.json(gson.toJson(dao.listarCriticos()));
        });

        app.get("/api/incidentes/{id}", ctx -> {
            Incidente i = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (i != null) ctx.json(gson.toJson(i));
            else ctx.status(404).result("{\"error\":\"Incidente no encontrado\"}");
        });

        app.post("/api/incidentes", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            Incidente i = new Incidente();
            i.setTitulo(body.get("titulo").getAsString());
            i.setDescripcion(body.get("descripcion").getAsString());
            i.setNivelRiesgo(body.get("nivelRiesgo").getAsString());
            i.setPrioridad(body.get("prioridad").getAsString());
            i.setIdUsuario(body.get("idUsuario").getAsInt());
            i.setIdTipo(body.get("idTipo").getAsInt());
            dao.insertar(i);
            ctx.status(201).result("{\"mensaje\":\"Incidente creado\"}");
        });

        app.put("/api/incidentes/{id}", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            Incidente i = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (i == null) {
                ctx.status(404).result("{\"error\":\"Incidente no encontrado\"}");
                return;
            }
            i.setTitulo(body.get("titulo").getAsString());
            i.setDescripcion(body.get("descripcion").getAsString());
            i.setNivelRiesgo(body.get("nivelRiesgo").getAsString());
            i.setEstado(body.get("estado").getAsString());
            i.setPrioridad(body.get("prioridad").getAsString());
            i.setIdTipo(body.get("idTipo").getAsInt());
            dao.actualizar(i);
            ctx.json("{\"mensaje\":\"Incidente actualizado\"}");
        });

        app.delete("/api/incidentes/{id}", ctx -> {
            dao.eliminar(Integer.parseInt(ctx.pathParam("id")));
            ctx.json("{\"mensaje\":\"Incidente eliminado\"}");
        });
    }
}