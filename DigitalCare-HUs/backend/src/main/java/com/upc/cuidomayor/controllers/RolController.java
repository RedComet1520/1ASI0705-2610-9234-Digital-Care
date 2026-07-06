package com.upc.cuidomayor.controllers;

import com.upc.cuidomayor.dtos.RolDTO;
import com.upc.cuidomayor.entidades.Rol;
import com.upc.cuidomayor.servicios.RolService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/roles")
public class RolController {

    @Autowired
    private RolService rolService;

    @Autowired
    private ModelMapper modelMapper;

    @GetMapping
    public List<RolDTO> listar() {
        return rolService.listar().stream()
                .map(rol -> modelMapper.map(rol, RolDTO.class))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public RolDTO buscarPorId(@PathVariable Integer id) {
        return modelMapper.map(rolService.buscarPorId(id), RolDTO.class);
    }

    @PostMapping
    public RolDTO registrar(@RequestBody RolDTO rolDTO) {
        Rol rol = modelMapper.map(rolDTO, Rol.class);
        Rol rolGuardado = rolService.registrar(rol);
        return modelMapper.map(rolGuardado, RolDTO.class);
    }

    @PutMapping("/{id}")
    public RolDTO actualizar(@PathVariable Integer id, @RequestBody RolDTO rolDTO) {
        Rol rol = modelMapper.map(rolDTO, Rol.class);
        Rol rolActualizado = rolService.actualizar(id, rol);
        return modelMapper.map(rolActualizado, RolDTO.class);
    }

    @DeleteMapping("/{id}")
    public String eliminar(@PathVariable Integer id) {
        rolService.eliminar(id);
        return "Rol eliminado correctamente";
    }
}
