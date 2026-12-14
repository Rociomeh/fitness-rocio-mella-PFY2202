import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkoutList } from './WorkoutList';

describe('WorkoutList', () => {
  test('muestra mensaje cuando la lista está vacía', () => {
    render(
      <WorkoutList
        workouts={[]}
        selectedId={null}
        onSelectWorkout={jest.fn()}
        onToggleComplete={jest.fn()}
      />
    );

    expect(screen.getByText(/no hay entrenamientos disponibles/i)).toBeInTheDocument();
  });

  test('dispara callbacks al ver detalles y cambiar estado', async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();
    const onToggle = jest.fn();
    const sample = [
      { id: '1', title: 'Cardio Express', duration: 20, category: 'Cardio', completed: false }
    ];

    render(
      <WorkoutList
        workouts={sample}
        selectedId="1"
        onSelectWorkout={onSelect}
        onToggleComplete={onToggle}
      />
    );

    await user.click(screen.getByRole('button', { name: /ver detalles/i }));
    expect(onSelect).toHaveBeenCalledWith(sample[0]);

    await user.click(screen.getByRole('button', { name: /marcar completado/i }));
    expect(onToggle).toHaveBeenCalledWith('1');
  });
});