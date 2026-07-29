package modelo;

public class Cumplimiento {
    private int idCumplimiento;
    private String estado;
    private String fechaRevision;
    private String observaciones;
    private int idNormativa;
    private int idAuditoria;
    private String nombreNormativa;

    public Cumplimiento() {}

    public int getIdCumplimiento() { return idCumplimiento; }
    public void setIdCumplimiento(int idCumplimiento) { this.idCumplimiento = idCumplimiento; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public String getFechaRevision() { return fechaRevision; }
    public void setFechaRevision(String fechaRevision) { this.fechaRevision = fechaRevision; }
    public String getObservaciones() { return observaciones; }
    public void setObservaciones(String observaciones) { this.observaciones = observaciones; }
    public int getIdNormativa() { return idNormativa; }
    public void setIdNormativa(int idNormativa) { this.idNormativa = idNormativa; }
    public int getIdAuditoria() { return idAuditoria; }
    public void setIdAuditoria(int idAuditoria) { this.idAuditoria = idAuditoria; }
    public String getNombreNormativa() { return nombreNormativa; }
    public void setNombreNormativa(String nombreNormativa) { this.nombreNormativa = nombreNormativa; }
}