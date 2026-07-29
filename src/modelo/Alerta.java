package modelo;

public class Alerta {
    private int idAlerta;
    private String tipo;
    private String descripcion;
    private String fechaGeneracion;
    private String estado;
    private int idIncidente;
    private String fechaAtencion;
    private String tituloIncidente;
    private String nivelRiesgo;

    public Alerta() {}

    public int getIdAlerta() { return idAlerta; }
    public void setIdAlerta(int idAlerta) { this.idAlerta = idAlerta; }
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getFechaGeneracion() { return fechaGeneracion; }
    public void setFechaGeneracion(String fechaGeneracion) { this.fechaGeneracion = fechaGeneracion; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public int getIdIncidente() { return idIncidente; }
    public void setIdIncidente(int idIncidente) { this.idIncidente = idIncidente; }
    public String getFechaAtencion() { return fechaAtencion; }
    public void setFechaAtencion(String fechaAtencion) { this.fechaAtencion = fechaAtencion; }
    public String getTituloIncidente() { return tituloIncidente; }
    public void setTituloIncidente(String tituloIncidente) { this.tituloIncidente = tituloIncidente; }
    public String getNivelRiesgo() { return nivelRiesgo; }
    public void setNivelRiesgo(String nivelRiesgo) { this.nivelRiesgo = nivelRiesgo; }
}