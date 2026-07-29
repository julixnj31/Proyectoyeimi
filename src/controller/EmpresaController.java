package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.EmpresaDAO;
import io.javalin.Javalin;
import modelo.Empresa;

public class EmpresaController {
    private final EmpresaDAO dao = new EmpresaDAO();
    private final Gson gson = new Gson();

    public EmpresaController(Javalin app) {
        app.get("/api/empresas", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });

        app.get("/api/empresas/{id}", ctx -> {
            Empresa e = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (e != null) ctx.json(gson.toJson(e));
            else ctx.status(404).result("{\"error\":\"Empresa no encontrada\"}");
        });

        app.post("/api/empresas", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            Empresa e = new Empresa();
            e.setNombre(body.get("nombre").getAsString());
            e.setNit(body.get("nit").getAsString());
            e.setDireccion(body.get("direccion").getAsString());
            e.setCiudad(body.get("ciudad").getAsString());
            e.setTelefono(body.get("telefono").getAsString());
            e.setCorreo(body.get("correo").getAsString());
            e.setEstado("Activa");
            e.setPaginaWeb(body.has("paginaWeb") ? body.get("paginaWeb").getAsString() : null);
            dao.insertar(e);
            ctx.status(201).result("{\"mensaje\":\"Empresa creada\"}");
        });

        app.put("/api/empresas/{id}", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            Empresa e = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (e == null) {
                ctx.status(404).result("{\"error\":\"Empresa no encontrada\"}");
                return;
            }
            e.setNombre(body.get("nombre").getAsString());
            e.setNit(body.get("nit").getAsString());
            e.setDireccion(body.get("direccion").getAsString());
            e.setCiudad(body.get("ciudad").getAsString());
            e.setTelefono(body.get("telefono").getAsString());
            e.setCorreo(body.get("correo").getAsString());
            e.setEstado(body.get("estado").getAsString());
            e.setPaginaWeb(body.has("paginaWeb") ? body.get("paginaWeb").getAsString() : null);
            dao.actualizar(e);
            ctx.json("{\"mensaje\":\"Empresa actualizada\"}");
        });

        app.delete("/api/empresas/{id}", ctx -> {
            dao.eliminar(Integer.parseInt(ctx.pathParam("id")));
            ctx.json("{\"mensaje\":\"Empresa eliminada\"}");
        });
    }
}