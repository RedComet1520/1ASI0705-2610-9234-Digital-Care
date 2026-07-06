package com.upc.cuidomayor.servicios;

import com.upc.cuidomayor.entidades.Rol;

import java.util.List;

public interface RolService {

    public List<Rol> listar();

    public Rol buscarPorId(Integer id);

    public Rol registrar(Rol rol);

    public Rol actualizar(Integer id, Rol rol);

    public void eliminar(Integer id);
}
