package com.upc.cuidomayor.controllers;

import com.upc.cuidomayor.dtos.UsuarioDTO;
import com.upc.cuidomayor.entidades.Usuario;
import com.upc.cuidomayor.servicios.UsuarioService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private ModelMapper modelMapper;

    @GetMapping
    public List<UsuarioDTO> listar() {
        return usuarioService.listar().stream()
                .map(u -> modelMapper.map(u, UsuarioDTO.class))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public UsuarioDTO buscarPorId(@PathVariable Integer id) {
        return modelMapper.map(usuarioService.buscarPorId(id), UsuarioDTO.class);
    }

    // US01 – Escenario 1: Registro exitoso de cuenta
    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody UsuarioDTO usuarioDTO) {
        try {
            Usuario usuario = modelMapper.map(usuarioDTO, Usuario.class);
            Usuario guardado = usuarioService.registrar(usuario);
            UsuarioDTO respuesta = modelMapper.map(guardado, UsuarioDTO.class);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of(
                            "mensaje", "Registrado satisfactoriamente",
                            "usuario", respuesta
                    ));
        } catch (RuntimeException e) {
            // US01 – Escenario 2: Campos inválidos o incompletos
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("mensaje", "Por favor complete todos los campos obligatorios"));
        }
    }

    @PutMapping("/{id}")
    public UsuarioDTO actualizar(@PathVariable Integer id, @RequestBody UsuarioDTO usuarioDTO) {
        Usuario usuario = modelMapper.map(usuarioDTO, Usuario.class);
        return modelMapper.map(usuarioService.actualizar(id, usuario), UsuarioDTO.class);
    }

    @DeleteMapping("/{id}")
    public String eliminar(@PathVariable Integer id) {
        usuarioService.eliminar(id);
        return "Usuario eliminado correctamente";
    }
}
