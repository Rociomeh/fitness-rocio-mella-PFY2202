import { render, screen } from '@testing-library/react';
import { WorkoutDetail } from './WorkoutDetail';

describe('WorkoutDetail', () => {
  test('muestra estado inicial cuando no hay entrenamiento seleccionado', () => {
    render(<WorkoutDetail workout={null} details={null} loading={false} error="" />);
    expect(screen.getByText(/selecciona un entrenamiento/i)).toBeInTheDocument();
  });

  test('renderiza calorías y ejercicios correctamente', () => {
    render(
      <WorkoutDetail
        workout={{ id: '1', title: 'HIIT', category: 'Cardio', duration: 30 }}
        details={{
          workoutId: '1',
          caloriesBurned: 380,
          exercises: [{ name: 'Burpees', reps: '4 series x 12 reps' }]
        }}
        loading={false}
        error=""
      />
    );

    expect(screen.getByText('380 kcal')).toBeInTheDocument();
    expect(screen.getByText('Burpees')).toBeInTheDocument();
    expect(screen.getByText('4 series x 12 reps')).toBeInTheDocument();
  });
});