package com.upc.cuidomayor.repositorios;

import com.upc.cuidomayor.entidades.Visita;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VisitaRepositorio extends JpaRepository<Visita, Integer> {
}
