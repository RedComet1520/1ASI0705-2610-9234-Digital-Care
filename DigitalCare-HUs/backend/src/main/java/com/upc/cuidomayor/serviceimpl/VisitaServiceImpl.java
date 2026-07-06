package com.upc.cuidomayor.serviceimpl;

import com.upc.cuidomayor.entidades.Visita;
import com.upc.cuidomayor.repositorios.AdultoMayorRepositorio;
import com.upc.cuidomayor.repositorios.UsuarioRepositorio;
import com.upc.cuidomayor.repositorios.VisitaRepositorio;
import com.upc.cuidomayor.servicios.VisitaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VisitaServiceImpl implements VisitaService {

    @Autowired
    private VisitaRepositorio visitaRepositorio;

    @Autowired
    private AdultoMayorRepositorio adultoMayorRepositorio;

    @Autowired
    private UsuarioRepositorio usuarioRepositorio;

    @Override
    public List<Visita> listar() {
        return visitaRepositorio.findAll();
    }

    @Override
    public Visita buscarPorId(Integer id) {
        return visitaRepositorio.findById(id)
                .orElseThrow(() -> new RuntimeException("Visita no encontrada"));
    }

    // US03 – Escenario 1: validar fecha/hora y adulto mayor antes de confirmar
    @Override
    public Visita registrar(Visita visita) {
        if (visita.getFechaHoraProgramada() == null)
            throw new RuntimeException("La fecha y hora de la visita son obligatorias");

        if (visita.getIdAdultoMayor() == null)
            throw new RuntimeException("El campo idAdultoMayor es obligatorio");
        if (!adultoMayorRepositorio.existsById(visita.getIdAdultoMayor()))
            throw new RuntimeException("No existe un Adulto Mayor con id: " + visita.getIdAdultoMayor());

        if (visita.getIdPersonal() != null && !usuarioRepositorio.existsById(visita.getIdPersonal()))
            throw new RuntimeException("No existe un Usuario (personal) con id: " + visita.getIdPersonal());

        // Estado inicial de la visita
        if (isBlank(visita.getEstadoVisita()))
            visita.setEstadoVisita("PENDIENTE");

        return visitaRepositorio.save(visita);
    }

    @Override
    public Visita actualizar(Integer id, Visita visita) {
        Visita existente = buscarPorId(id);
        existente.setIdAdultoMayor(visita.getIdAdultoMayor());
        existente.setIdPersonal(visita.getIdPersonal());
        existente.setIdInstitucionSolicitante(visita.getIdInstitucionSolicitante());
        existente.setFechaHoraProgramada(visita.getFechaHoraProgramada());
        existente.setDuracion(visita.getDuracion());
        existente.setPrioridad(visita.getPrioridad());
        existente.setEstadoVisita(visita.getEstadoVisita());
        existente.setObservacionesAgenda(visita.getObservacionesAgenda());
        return visitaRepositorio.save(existente);
    }

    @Override
    public void eliminar(Integer id) {
        visitaRepositorio.delete(buscarPorId(id));
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}
