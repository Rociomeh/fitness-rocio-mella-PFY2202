import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkoutForm } from './WorkoutForm';

describe('WorkoutForm', () => {
  test('muestra error si se envía sin título', async () => {
    const user = userEvent.setup();
    const mockCreate = jest.fn();

    render(<WorkoutForm onCreateWorkout={mockCreate} />);
    await user.click(screen.getByRole('button', { name: /agregar entrenamiento/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      /ingresa un título para el entrenamiento/i
    );
    expect(mockCreate).not.toHaveBeenCalled();
  });

  test('muestra error si la duración es menor o igual a cero', async () => {
    const user = userEvent.setup();
    const mockCreate = jest.fn();

    render(<WorkoutForm onCreateWorkout={mockCreate} />);
    await user.type(screen.getByLabelText(/título/i), 'Sprint');
    const durationInput = screen.getByLabelText(/duración/i);
    await user.clear(durationInput);
    await user.type(durationInput, '0');
    await user.click(screen.getByRole('button', { name: /agregar entrenamiento/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      /la duración debe ser mayor a 0/i
    );
    expect(mockCreate).not.toHaveBeenCalled();
  });

  test('envía los datos correctamente y limpia el formulario', async () => {
    const user = userEvent.setup();
    const mockCreate = jest.fn().mockResolvedValue({});

    render(<WorkoutForm onCreateWorkout={mockCreate} />);
    await user.type(screen.getByLabelText(/título/i), 'Piernas Potencia');
    const durationInput = screen.getByLabelText(/duración/i);
    await user.clear(durationInput);
    await user.type(durationInput, '50');
    await user.selectOptions(screen.getByLabelText(/categoría/i), 'Fuerza');
    await user.click(screen.getByRole('button', { name: /agregar entrenamiento/i }));

    expect(mockCreate).toHaveBeenCalledWith({
      title: 'Piernas Potencia',
      duration: 50,
      category: 'Fuerza'
    });
    expect(screen.getByLabelText(/título/i)).toHaveValue('');
  });
});