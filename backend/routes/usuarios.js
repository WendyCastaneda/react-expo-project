import { Router } from 'express';
import * as userController from '../controllers/usuarioController.js';

const router = Router();

router.get('/', userController.getUsuarios);
router.get('/buscarPorCorreo/:correo', userController.getUsuarioByCorreo);
router.get('/buscarPorNombre/:nombre', userController.getBuscarNombre);
router.post('/', userController.registrarUsuario);
router.post('/login', userController.login);
router.put('/:id', userController.actualizarUsuario);
router.delete('/:id', userController.eliminarUsuario);

export default router;