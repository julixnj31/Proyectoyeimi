package util;

import java.util.regex.Pattern;

public class Validator {

    public static String validarEmail(String email) {
        if (email == null || email.isBlank()) return "El correo es requerido";
        if (!Pattern.matches("^[\\w-.]+@([\\w-]+\\.)+[\\w-]{2,4}$", email))
            return "El formato del correo no es valido";
        return null;
    }

    public static String validarDocumento(String doc) {
        if (doc == null || doc.isBlank()) return "El documento es requerido";
        if (!Pattern.matches("\\d{6,15}", doc))
            return "El documento debe tener entre 6 y 15 digitos";
        return null;
    }

    public static String validarTelefono(String tel) {
        if (tel != null && !tel.isBlank() && !Pattern.matches("\\d{7,15}", tel))
            return "El telefono debe tener entre 7 y 15 digitos";
        return null;
    }

    public static String validarRequerido(String valor, String campo) {
        if (valor == null || valor.isBlank()) return campo + " es requerido";
        return null;
    }

    public static String validarNIT(String nit) {
        if (nit == null || nit.isBlank()) return "El NIT es requerido";
        return null;
    }
}