package com.upc.cuidomayor.controllers;

import com.upc.cuidomayor.dtos.VisitaDTO;
import com.upc.cuidomayor.entidades.Visita;
import com.upc.cuidomayor.servicios.VisitaService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/visitas")
public class VisitaController {

    @Autowired
    private VisitaService visitaService;

    @Autowired
    private ModelMapper modelMapper;

    @GetMapping
    public List<VisitaDTO> listar() {
        return visitaService.listar().stream()
                .map(v -> modelMapper.map(v, VisitaDTO.class))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public VisitaDTO buscarPorId(@PathVariable Integer id) {
        return modelMapper.map(visitaService.buscarPorId(id), VisitaDTO.class);
    }

    // US03 – Escenario 1: Solicitar visita de revisión
    @PostMapping
    public ResponseEntity<?> solicitar(@RequestBody VisitaDTO visitaDTO) {
        try {
            Visita visita = modelMapper.map(visitaDTO, Visita.class);
            Visita guardada = visitaService.registrar(visita);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of(
                            "mensaje", "Visita confirmada. El profesional de atención ha sido notificado.",
                            "visita", modelMapper.map(guardada, VisitaDTO.class)
                    ));
        } catch (RuntimeException e) {
            // US03 – Escenario 2: error al procesar solicitud
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensaje", "No se pudo procesar la solicitud, intente nuevamente"));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Integer id, @RequestBody VisitaDTO visitaDTO) {
        try {
            Visita visita = modelMapper.map(visitaDTO, Visita.class);
            Visita actualizada = visitaService.actualizar(id, visita);
            return ResponseEntity.ok(modelMapper.map(actualizada, VisitaDTO.class));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensaje", "No se pudo actualizar la visita, intente nuevamente"));
        }
    }

    @DeleteMapping("/{id}")
    public String eliminar(@PathVariable Integer id) {
        visitaService.eliminar(id);
        return "Visita eliminada correctamente";
    }
}
