package modelo;

public class Normativa {
    private int idNormativa;
    private String nombre;
    private String descripcion;
    private String fechaPublicacion;

    public Normativa() {}

    public int getIdNormativa() { return idNormativa; }
    public void setIdNormativa(int idNormativa) { this.idNormativa = idNormativa; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getFechaPublicacion() { return fechaPublicacion; }
    public void setFechaPublicacion(String fechaPublicacion) { this.fechaPublicacion = fechaPublicacion; }
}