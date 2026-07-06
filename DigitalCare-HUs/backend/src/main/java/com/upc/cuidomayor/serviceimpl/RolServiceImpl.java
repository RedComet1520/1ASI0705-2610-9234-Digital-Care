package com.upc.cuidomayor.serviceimpl;

import com.upc.cuidomayor.entidades.Rol;
import com.upc.cuidomayor.repositorios.RolRepositorio;
import com.upc.cuidomayor.servicios.RolService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RolServiceImpl implements RolService {

    @Autowired
    private RolRepositorio rolRepositorio;

    @Override
    public List<Rol> listar() {
        return rolRepositorio.findAll();
    }

    @Override
    public Rol buscarPorId(Integer id) {
        Rol rolEncontrado = rolRepositorio.findById(id).orElse(null);

        if (rolEncontrado == null) {
            throw new RuntimeException("Rol no encontrado");
        }

        return rolEncontrado;
    }

    @Override
    public Rol registrar(Rol rol) {
        return rolRepositorio.save(rol);
    }

    @Override
    public Rol actualizar(Integer id, Rol rol) {
        Rol rolExistente = buscarPorId(id);

        rolExistente.setNombreRol(rol.getNombreRol());
        rolExistente.setDescripcion(rol.getDescripcion());

        return rolRepositorio.save(rolExistente);
    }

    @Override
    public void eliminar(Integer id) {
        Rol rolExistente = buscarPorId(id);
        rolRepositorio.delete(rolExistente);
    }
}
