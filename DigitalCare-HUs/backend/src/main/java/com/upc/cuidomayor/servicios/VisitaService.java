package com.upc.cuidomayor.servicios;

import com.upc.cuidomayor.entidades.Visita;

import java.util.List;

public interface VisitaService {

    public List<Visita> listar();

    public Visita buscarPorId(Integer id);

    public Visita registrar(Visita visita);

    public Visita actualizar(Integer id, Visita visita);

    public void eliminar(Integer id);
}
