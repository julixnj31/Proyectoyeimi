package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import dao.UsuarioDAO;
import io.javalin.Javalin;
import modelo.Usuario;

public class LoginController {
    private final UsuarioDAO usuarioDAO = new UsuarioDAO();
    private final Gson gson = new Gson();

    public LoginController(Javalin app) {
        app.post("/api/login", ctx -> {
            JsonObject body = gson.fromJson(ctx.body(), JsonObject.class);
            String correo = body.get("correo").getAsString();
            String password = body.get("password").getAsString();

            Usuario user = usuarioDAO.login(correo, password);
            if (user != null) {
                usuarioDAO.actualizarUltimoAcceso(user.getIdUsuario());
                ctx.json(gson.toJson(user));
            } else {
                ctx.status(401).result("{\"error\":\"Credenciales invalidas\"}");
            }
        });
    }
}