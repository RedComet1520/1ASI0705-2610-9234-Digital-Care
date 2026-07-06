package com.upc.cuidomayor.entidades;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "visitas")
public class Visita {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idVisita;

    private Integer idAdultoMayor;

    private Integer idPersonal;

    private Integer idInstitucionSolicitante;

    private LocalDateTime fechaHoraProgramada;

    @Column(length = 30)
    private String duracion;

    @Column(length = 40)
    private String prioridad;

    @Column(length = 40)
    private String estadoVisita;

    @Column(length = 300)
    private String observacionesAgenda;

    public Integer getIdVisita() {
        return idVisita;
    }

    public void setIdVisita(Integer idVisita) {
        this.idVisita = idVisita;
    }

    public Integer getIdAdultoMayor() {
        return idAdultoMayor;
    }

    public void setIdAdultoMayor(Integer idAdultoMayor) {
        this.idAdultoMayor = idAdultoMayor;
    }

    public Integer getIdPersonal() {
        return idPersonal;
    }

    public void setIdPersonal(Integer idPersonal) {
        this.idPersonal = idPersonal;
    }

    public Integer getIdInstitucionSolicitante() {
        return idInstitucionSolicitante;
    }

    public void setIdInstitucionSolicitante(Integer idInstitucionSolicitante) {
        this.idInstitucionSolicitante = idInstitucionSolicitante;
    }

    public LocalDateTime getFechaHoraProgramada() {
        return fechaHoraProgramada;
    }

    public void setFechaHoraProgramada(LocalDateTime fechaHoraProgramada) {
        this.fechaHoraProgramada = fechaHoraProgramada;
    }

    public String getDuracion() {
        return duracion;
    }

    public void setDuracion(String duracion) {
        this.duracion = duracion;
    }

    public String getPrioridad() {
        return prioridad;
    }

    public void setPrioridad(String prioridad) {
        this.prioridad = prioridad;
    }

    public String getEstadoVisita() {
        return estadoVisita;
    }

    public void setEstadoVisita(String estadoVisita) {
        this.estadoVisita = estadoVisita;
    }

    public String getObservacionesAgenda() {
        return observacionesAgenda;
    }

    public void setObservacionesAgenda(String observacionesAgenda) {
        this.observacionesAgenda = observacionesAgenda;
    }
}
