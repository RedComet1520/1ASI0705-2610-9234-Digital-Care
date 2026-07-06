package com.upc.cuidomayor.repositorios;

import com.upc.cuidomayor.entidades.AdultoMayor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AdultoMayorRepositorio extends JpaRepository<AdultoMayor, Integer> {
}
