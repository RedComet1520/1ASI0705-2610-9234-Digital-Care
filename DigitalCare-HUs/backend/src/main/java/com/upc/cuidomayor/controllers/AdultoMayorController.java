package com.upc.cuidomayor.controllers;

import com.upc.cuidomayor.dtos.AdultoMayorDTO;
import com.upc.cuidomayor.entidades.AdultoMayor;
import com.upc.cuidomayor.servicios.AdultoMayorService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/adultos-mayores")
public class AdultoMayorController {

    @Autowired
    private AdultoMayorService adultoMayorService;

    @Autowired
    private ModelMapper modelMapper;

    @GetMapping
    public List<AdultoMayorDTO> listar() {
        return adultoMayorService.listar().stream()
                .map(a -> modelMapper.map(a, AdultoMayorDTO.class))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public AdultoMayorDTO buscarPorId(@PathVariable Integer id) {
        return modelMapper.map(adultoMayorService.buscarPorId(id), AdultoMayorDTO.class);
    }

    // US02 – Escenario 1: Agregar perfil de adulto mayor
    @PostMapping
    public ResponseEntity<?> registrar(@RequestBody AdultoMayorDTO adultoMayorDTO) {
        try {
            // En alta siempre es un registro nuevo: ignorar cualquier id entrante
            adultoMayorDTO.setIdAdultoMayor(null);
            AdultoMayor adultoMayor = modelMapper.map(adultoMayorDTO, AdultoMayor.class);
            AdultoMayor guardado = adultoMayorService.registrar(adultoMayor);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of(
                            "mensaje", "Perfil guardado correctamente",
                            "adultoMayor", modelMapper.map(guardado, AdultoMayorDTO.class)
                    ));
        } catch (IllegalArgumentException e) {
            // US02 – Escenario 2: datos incompletos o inválidos (validación)
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensaje", e.getMessage()));
        } catch (Exception e) {
            // Cualquier otro error: devolver el motivo real, no enmascararlo
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("mensaje", "Error al guardar el perfil: " + e.getMessage()));
        }
    }

    // US06 – Escenario 1: Editar perfil del adulto mayor
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Integer id, @RequestBody AdultoMayorDTO adultoMayorDTO) {
        try {
            AdultoMayor adultoMayor = modelMapper.map(adultoMayorDTO, AdultoMayor.class);
            AdultoMayor actualizado = adultoMayorService.actualizar(id, adultoMayor);
            return ResponseEntity.ok(Map.of(
                    "mensaje", "Perfil actualizado correctamente",
                    "adultoMayor", modelMapper.map(actualizado, AdultoMayorDTO.class)
            ));
        } catch (IllegalArgumentException e) {
            // US06 – Escenario 2: error de validación
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensaje", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("mensaje", "No se pudo guardar los cambios: " + e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public String eliminar(@PathVariable Integer id) {
        adultoMayorService.eliminar(id);
        return "Adulto mayor eliminado correctamente";
    }
}
