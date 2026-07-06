package com.upc.cuidomayor.servicios;

import com.upc.cuidomayor.entidades.Usuario;

import java.util.List;

public interface UsuarioService {

    public List<Usuario> listar();

    public Usuario buscarPorId(Integer id);

    public Usuario registrar(Usuario usuario);

    public Usuario actualizar(Integer id, Usuario usuario);

    public void eliminar(Integer id);
}
