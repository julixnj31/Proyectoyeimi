package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.UsuarioDAO;
import io.javalin.Javalin;
import modelo.Usuario;
import util.Validator;

public class UsuarioController {
    private final UsuarioDAO dao = new UsuarioDAO();
    private final Gson gson = new Gson();

    public UsuarioController(Javalin app) {
        app.get("/api/usuarios", ctx -> {
            ctx.json(gson.toJson(dao.listar()));
        });

        app.get("/api/usuarios/{id}", ctx -> {
            Usuario u = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (u != null) ctx.json(gson.toJson(u));
            else ctx.status(404).result("{\"error\":\"Usuario no encontrado\"}");
        });

        app.post("/api/usuarios", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            String error = Validator.validarRequerido(body.get("nombre").getAsString(), "Nombre");
            if (error == null) error = Validator.validarDocumento(body.get("documento").getAsString());
            if (error == null) error = Validator.validarEmail(body.get("correo").getAsString());
            if (error != null) {
                ctx.status(400).result("{\"error\":\"" + error + "\"}");
                return;
            }
            Usuario u = new Usuario();
            u.setNombre(body.get("nombre").getAsString());
            u.setApellido(body.get("apellido").getAsString());
            u.setDocumento(body.get("documento").getAsString());
            u.setCorreo(body.get("correo").getAsString());
            u.setTelefono(body.has("telefono") ? body.get("telefono").getAsString() : null);
            u.setPassword(body.get("password").getAsString());
            u.setEstado("Activo");
            u.setIdRol(body.get("idRol").getAsInt());
            u.setIdEmpresa(body.get("idEmpresa").getAsInt());
            dao.insertar(u);
            ctx.status(201).result("{\"mensaje\":\"Usuario creado\"}");
        });

        app.put("/api/usuarios/{id}", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            Usuario u = dao.buscar(Integer.parseInt(ctx.pathParam("id")));
            if (u == null) {
                ctx.status(404).result("{\"error\":\"Usuario no encontrado\"}");
                return;
            }
            u.setNombre(body.get("nombre").getAsString());
            u.setApellido(body.get("apellido").getAsString());
            u.setDocumento(body.get("documento").getAsString());
            u.setCorreo(body.get("correo").getAsString());
            u.setTelefono(body.has("telefono") ? body.get("telefono").getAsString() : null);
            u.setEstado(body.get("estado").getAsString());
            u.setIdRol(body.get("idRol").getAsInt());
            u.setIdEmpresa(body.get("idEmpresa").getAsInt());
            dao.actualizar(u);
            ctx.json("{\"mensaje\":\"Usuario actualizado\"}");
        });

        app.delete("/api/usuarios/{id}", ctx -> {
            dao.eliminar(Integer.parseInt(ctx.pathParam("id")));
            ctx.json("{\"mensaje\":\"Usuario eliminado\"}");
        });

        app.get("/api/usuarios/buscar/{documento}", ctx -> {
            Usuario u = dao.buscarPorDocumento(ctx.pathParam("documento"));
            if (u != null) ctx.json(gson.toJson(u));
            else ctx.status(404).result("{\"error\":\"Usuario no encontrado\"}");
        });
    }
}