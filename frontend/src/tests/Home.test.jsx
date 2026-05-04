
import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../pages/Home';
import { BrowserRouter } from 'react-router-dom';

beforeEach(() => {
  localStorage.setItem('usuario', JSON.stringify({
    id: 1,
    nombre: 'Angela'
  }));
});

afterEach(() => {
  localStorage.clear();
});

test('muestra el título BIENVENIDO', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  expect(screen.getByRole('heading', { name: 'BIENVENIDO' })).toBeInTheDocument();
});

test('muestra el nombre del usuario', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  expect(screen.getByText('Angela')).toBeInTheDocument();
});

test('muestra el input de nuevo nombre', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  expect(screen.getByPlaceholderText('Nuevo nombre')).toBeInTheDocument();
});

test('muestra los botones de acciones', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  expect(screen.getByText('ACTUALIZAR NOMBRE')).toBeInTheDocument();
  expect(screen.getByText('ELIMINAR CUENTA')).toBeInTheDocument();
  expect(screen.getByText('CERRAR SESIÓN')).toBeInTheDocument();
});