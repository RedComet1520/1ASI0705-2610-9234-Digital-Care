package com.upc.cuidomayor.servicios;

import com.upc.cuidomayor.entidades.AdultoMayor;

import java.util.List;

public interface AdultoMayorService {

    public List<AdultoMayor> listar();

    public AdultoMayor buscarPorId(Integer id);

    public AdultoMayor registrar(AdultoMayor adultoMayor);

    public AdultoMayor actualizar(Integer id, AdultoMayor adultoMayor);

    public void eliminar(Integer id);
}
