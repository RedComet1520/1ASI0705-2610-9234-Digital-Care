package com.upc.cuidomayor.serviceimpl;

import com.upc.cuidomayor.entidades.AdultoMayor;
import com.upc.cuidomayor.repositorios.AdultoMayorRepositorio;
import com.upc.cuidomayor.servicios.AdultoMayorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdultoMayorServiceImpl implements AdultoMayorService {

    @Autowired
    private AdultoMayorRepositorio adultoMayorRepositorio;

    @Override
    public List<AdultoMayor> listar() {
        return adultoMayorRepositorio.findAll();
    }

    @Override
    public AdultoMayor buscarPorId(Integer id) {
        return adultoMayorRepositorio.findById(id)
                .orElseThrow(() -> new RuntimeException("Adulto mayor no encontrado"));
    }

    // US02 – Escenario 1 y 2: validar campos obligatorios
    @Override
    public AdultoMayor registrar(AdultoMayor adultoMayor) {
        if (isBlank(adultoMayor.getNombres()))
            throw new IllegalArgumentException("El campo nombres es obligatorio");
        if (isBlank(adultoMayor.getApellidos()))
            throw new IllegalArgumentException("El campo apellidos es obligatorio");
        if (adultoMayor.getEdad() == null)
            throw new IllegalArgumentException("El campo edad es obligatorio");
        if (isBlank(adultoMayor.getDireccion()))
            throw new IllegalArgumentException("El campo dirección es obligatorio");
        if (isBlank(adultoMayor.getEstadoSalud()))
            throw new IllegalArgumentException("El campo estado de salud es obligatorio");

        if (isBlank(adultoMayor.getEstado()))
            adultoMayor.setEstado("ACTIVO");

        return adultoMayorRepositorio.save(adultoMayor);
    }

    // US06 – Escenario 1 y 2: actualizar campos del perfil
    @Override
    public AdultoMayor actualizar(Integer id, AdultoMayor adultoMayor) {
        AdultoMayor existente = buscarPorId(id);

        if (isBlank(adultoMayor.getNombres()))
            throw new IllegalArgumentException("El campo nombres es obligatorio");
        if (isBlank(adultoMayor.getApellidos()))
            throw new IllegalArgumentException("El campo apellidos es obligatorio");

        existente.setNombres(adultoMayor.getNombres());
        existente.setApellidos(adultoMayor.getApellidos());
        existente.setEdad(adultoMayor.getEdad());
        existente.setDireccion(adultoMayor.getDireccion());
        existente.setDepartamento(adultoMayor.getDepartamento());
        existente.setProvincia(adultoMayor.getProvincia());
        existente.setDistrito(adultoMayor.getDistrito());
        existente.setEstadoSalud(adultoMayor.getEstadoSalud());
        existente.setObservacionesGenerales(adultoMayor.getObservacionesGenerales());
        existente.setContactoEmergencia(adultoMayor.getContactoEmergencia());
        existente.setTelefonoEmergencia(adultoMayor.getTelefonoEmergencia());
        existente.setEstado(adultoMayor.getEstado());

        return adultoMayorRepositorio.save(existente);
    }

    @Override
    public void eliminar(Integer id) {
        adultoMayorRepositorio.delete(buscarPorId(id));
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}
