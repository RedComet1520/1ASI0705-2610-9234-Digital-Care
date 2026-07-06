package com.upc.cuidomayor.serviceimpl;

import com.upc.cuidomayor.entidades.Usuario;
import com.upc.cuidomayor.repositorios.RolRepositorio;
import com.upc.cuidomayor.repositorios.UsuarioRepositorio;
import com.upc.cuidomayor.security.entities.Role;
import com.upc.cuidomayor.security.entities.User;
import com.upc.cuidomayor.security.repositories.RoleRepository;
import com.upc.cuidomayor.security.repositories.UserRepository;
import com.upc.cuidomayor.servicios.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepositorio usuarioRepositorio;

    @Autowired
    private RolRepositorio rolRepositorio;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Repos de seguridad: para que el usuario registrado pueda iniciar sesión
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Override
    public List<Usuario> listar() {
        return usuarioRepositorio.findAll();
    }

    @Override
    public Usuario buscarPorId(Integer id) {
        return usuarioRepositorio.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    // US01 – Escenario 1: validar campos obligatorios antes de guardar
    @Override
    @Transactional
    public Usuario registrar(Usuario usuario) {
        // Validar campos obligatorios (US01 – Escenario 2)
        if (isBlank(usuario.getNombres()))
            throw new RuntimeException("El campo nombres es obligatorio");
        if (isBlank(usuario.getApellidos()))
            throw new RuntimeException("El campo apellidos es obligatorio");
        if (isBlank(usuario.getEmail()))
            throw new RuntimeException("El campo email es obligatorio");
        if (isBlank(usuario.getTelefono()))
            throw new RuntimeException("El campo teléfono es obligatorio");
        if (isBlank(usuario.getPasswordHash()))
            throw new RuntimeException("El campo contraseña es obligatorio");
        if (isBlank(usuario.getUbicacion()))
            throw new RuntimeException("El campo ubicación es obligatorio");

        // Email único
        if (usuarioRepositorio.existsByEmail(usuario.getEmail()))
            throw new RuntimeException("Ya existe una cuenta con ese email");

        // Validar rol si se envía
        if (usuario.getIdRol() != null && !rolRepositorio.existsById(usuario.getIdRol()))
            throw new RuntimeException("No existe un Rol con id: " + usuario.getIdRol());

        // Encriptar contraseña
        usuario.setPasswordHash(passwordEncoder.encode(usuario.getPasswordHash()));

        if (usuario.getFechaRegistro() == null)
            usuario.setFechaRegistro(LocalDateTime.now());

        if (isBlank(usuario.getEstado()))
            usuario.setEstado("ACTIVO");

        Usuario guardado = usuarioRepositorio.save(usuario);

        // US01: crear también la credencial de seguridad para que el usuario
        // pueda iniciar sesión por /api/authenticate. El username es el email.
        crearCredencialSeguridad(usuario.getEmail(), usuario.getPasswordHash());

        return guardado;
    }

    /**
     * Crea un User de seguridad con rol ROLE_USER usando el email como
     * username y la contraseña ya encriptada. Si ya existe, no hace nada.
     */
    private void crearCredencialSeguridad(String email, String passwordYaEncriptada) {
        if (userRepository.findByUsername(email).isPresent()) {
            return;
        }
        Role roleUser = roleRepository.findByName("ROLE_USER")
                .orElseGet(() -> {
                    Role r = new Role();
                    r.setName("ROLE_USER");
                    return roleRepository.save(r);
                });

        User user = new User();
        user.setUsername(email);
        user.setPassword(passwordYaEncriptada); // ya viene encriptada con BCrypt
        Set<Role> roles = new HashSet<>();
        roles.add(roleUser);
        user.setRoles(roles);
        userRepository.save(user);
    }

    @Override
    public Usuario actualizar(Integer id, Usuario usuario) {
        Usuario existente = buscarPorId(id);
        existente.setIdRol(usuario.getIdRol());
        existente.setNombres(usuario.getNombres());
        existente.setApellidos(usuario.getApellidos());
        existente.setEmail(usuario.getEmail());
        existente.setTelefono(usuario.getTelefono());
        existente.setUbicacion(usuario.getUbicacion());
        existente.setEstado(usuario.getEstado());
        // Solo actualiza contraseña si se envía una nueva
        if (!isBlank(usuario.getPasswordHash()))
            existente.setPasswordHash(passwordEncoder.encode(usuario.getPasswordHash()));
        return usuarioRepositorio.save(existente);
    }

    @Override
    public void eliminar(Integer id) {
        usuarioRepositorio.delete(buscarPorId(id));
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}
