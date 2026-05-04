import { pool } from '../db.js';

export const getAllUsuarios = async () => {
  const result = await pool.query('SELECT * FROM usuarios');
  return result.rows;
};

export const getUsuarioByCorreo = async (correo) => {
  const result = await pool.query('SELECT * FROM usuarios WHERE correo_acceso = $1', [correo]);
  return result.rows;
};

export const getBuscarNombre = async (nombre) => {
  const buscar = `%${nombre}%`;
  const result = await pool.query('SELECT * FROM usuarios WHERE nombre LIKE $1', [buscar]);
  return result.rows;
};

export const registrarUsuario = async (nombre, apellido, telefono, correo_acceso, contrasena, fecha_nacimiento, departamento, ciudad) => {
  const result = await pool.query(
    'INSERT INTO usuarios (nombre, apellido, telefono, correo_acceso, contrasena, fecha_nacimiento, departamento, ciudad) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
    [nombre, apellido, telefono, correo_acceso, contrasena, fecha_nacimiento, departamento, ciudad]
  );
  return result.rows[0];
};

export const loginUsuario = async (correo_acceso, contrasena) => {
  const result = await pool.query(
    'SELECT * FROM usuarios WHERE correo_acceso = $1 AND contrasena = $2',
    [correo_acceso, contrasena]
  );
  if (result.rows.length === 0) throw new Error('Credenciales incorrectas');
  return result.rows[0];
};

export const actualizarUsuario = async (datos) => {
  const result = await pool.query(
    'UPDATE usuarios SET nombre=$1 WHERE id=$2 RETURNING *',
    datos
  );
  if (result.rowCount === 0) throw new Error('Usuario no encontrado');
  return result.rows[0];
};

export const eliminarUsuario = async (id) => {
  const usuario = await pool.query(
    'SELECT * FROM usuarios WHERE id = $1', 
    [id]
  );
  if (usuario.rowCount === 0) throw new Error('Usuario no encontrado');
  await pool.query('DELETE FROM usuarios WHERE id = $1', [id]);
  return { message: 'Usuario eliminado correctamente', usuario: usuario.rows[0] };
};

