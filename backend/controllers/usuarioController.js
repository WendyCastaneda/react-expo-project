import * as userService from '../services/usuarioServices.js';

export const getUsuarios = async (req, res, next) => {
  try {
    const usuarios = await userService.getAllUsuarios();
    res.json(usuarios);
  } catch (err) { next(err); }
};

export const getUsuarioByCorreo = async (req, res, next) => {
  try {
    const { correo } = req.params;
    const usuarios = await userService.getUsuarioByCorreo(correo);
    res.json(usuarios);
  } catch (err) { next(err); }
};

export const getBuscarNombre = async (req, res, next) => {
  try {
    const { nombre } = req.params;
    const usuarios = await userService.getBuscarNombre(nombre);
    res.json(usuarios);
  } catch (err) { next(err); }
};

export const registrarUsuario = async (req, res, next) => {
  try {
    const { nombre, apellido, telefono, correo_acceso, contrasena, fecha_nacimiento, departamento, ciudad } = req.body;
    const nuevoUsuario = await userService.registrarUsuario(nombre, apellido, telefono, correo_acceso, contrasena, fecha_nacimiento, departamento, ciudad);
    res.status(201).json(nuevoUsuario);
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { correo_acceso, contrasena } = req.body;
    if (!correo_acceso || !contrasena) {
      return res.status(400).json({ error: 'Faltan datos' });
    }
    const usuario = await userService.loginUsuario(correo_acceso, contrasena);
    res.status(200).json({ message: 'Login exitoso', usuario });
  } catch (err) { next(err); }
};

export const actualizarUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;
    const updatedUsuario = await userService.actualizarUsuario([nombre, id]);
    res.status(200).json({ usuario: updatedUsuario });
  } catch (err) { next(err); }
};

export const eliminarUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await userService.eliminarUsuario(id);
    res.status(200).json(result);
  } catch (err) { next(err); }
};