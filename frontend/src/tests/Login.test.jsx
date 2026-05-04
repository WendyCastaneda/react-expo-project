import React from 'react';
import { render, screen } from '@testing-library/react';
import Login from '../pages/Login';
import { BrowserRouter } from 'react-router-dom';

test('muestra el título LOGIN', () => {
  render(
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  );
  expect(screen.getByRole('heading', { name: 'LOGIN' })).toBeInTheDocument();
});

test('muestra los campos de email y contraseña', () => {
  render(
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  );
  expect(screen.getByPlaceholderText('someone@gmail.com')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('••••••••••••')).toBeInTheDocument();
});