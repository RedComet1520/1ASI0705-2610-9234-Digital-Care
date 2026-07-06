package com.upc.cuidomayor.security.config;

import com.upc.cuidomayor.security.entities.Role;
import com.upc.cuidomayor.security.entities.User;
import com.upc.cuidomayor.security.repositories.RoleRepository;
import com.upc.cuidomayor.security.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

/**
 * Carga datos iniciales de seguridad al arrancar:
 *   - Roles: ROLE_ADMIN y ROLE_USER
 *   - Usuario admin de prueba:
 *       username: admin
 *       password: admin123
 *   - Usuario normal de prueba:
 *       username: usuario
 *       password: usuario123
 */
@Component
public class DataLoaderSeguridad implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataLoaderSeguridad(RoleRepository roleRepository,
                               UserRepository userRepository,
                               PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (roleRepository.count() > 0) {
            return; // ya sembrado
        }

        Role roleAdmin = new Role();
        roleAdmin.setName("ROLE_ADMIN");
        roleRepository.save(roleAdmin);

        Role roleUser = new Role();
        roleUser.setName("ROLE_USER");
        roleRepository.save(roleUser);

        // Re-leer roles desde la BD para que estén en estado "managed"
        Role adminRoleManaged = roleRepository.findByName("ROLE_ADMIN").orElseThrow();
        Role userRoleManaged  = roleRepository.findByName("ROLE_USER").orElseThrow();

        // Usuario admin
        User admin = new User();
        admin.setUsername("admin");
        admin.setPassword(passwordEncoder.encode("admin123"));
        Set<Role> rolesAdmin = new HashSet<>();
        rolesAdmin.add(adminRoleManaged);
        rolesAdmin.add(userRoleManaged);
        admin.setRoles(rolesAdmin);
        userRepository.save(admin);

        // Usuario normal
        User usuario = new User();
        usuario.setUsername("usuario");
        usuario.setPassword(passwordEncoder.encode("usuario123"));
        Set<Role> rolesUsuario = new HashSet<>();
        rolesUsuario.add(userRoleManaged);
        usuario.setRoles(rolesUsuario);
        userRepository.save(usuario);
    }
}
