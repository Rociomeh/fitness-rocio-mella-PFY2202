import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, graphql, HttpResponse } from 'msw';
import { server } from './mocks/server';
import { App } from './App';

describe('App - Integración con MSW (REST y GraphQL)', () => {
  test('carga y muestra los entrenamientos desde la API REST mock', async () => {
    render(<App />);

    expect(await screen.findByText('HIIT Quemagrasa')).toBeInTheDocument();
    expect(screen.getByText('Fuerza Tren Superior')).toBeInTheDocument();
    expect(screen.getByText('Movilidad y Core')).toBeInTheDocument();
    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      'Progreso: 1 de 3 entrenamientos completados'
    );
  });

  test('filtra los entrenamientos por categoría', async () => {
    const user = userEvent.setup();
    render(<App />);

    await screen.findByText('HIIT Quemagrasa');
    await user.selectOptions(screen.getByLabelText(/filtrar por categoría/i), 'Fuerza');

    expect(screen.getByText('Fuerza Tren Superior')).toBeInTheDocument();
    expect(screen.queryByText('HIIT Quemagrasa')).not.toBeInTheDocument();
  });

  test('obtiene y muestra detalles del entrenamiento desde la API GraphQL mock', async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstItem = await screen.findByTestId('workout-item-1');
    await user.click(within(firstItem).getByRole('button', { name: /ver detalles/i }));

    expect(await screen.findByText('380 kcal')).toBeInTheDocument();
    expect(screen.getByText('Burpees')).toBeInTheDocument();
    expect(screen.getByText('4 series x 12 reps')).toBeInTheDocument();
  });

  test('permite registrar un nuevo entrenamiento y actualizar el progreso', async () => {
    const user = userEvent.setup();
    render(<App />);

    await screen.findByText('HIIT Quemagrasa');

    await user.type(screen.getByLabelText(/título/i), 'Circuito Funcional');
    await user.click(screen.getByRole('button', { name: /agregar entrenamiento/i }));

    expect(await screen.findByText('Circuito Funcional')).toBeInTheDocument();
    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      'Progreso: 1 de 4 entrenamientos completados'
    );

    const firstItem = screen.getByTestId('workout-item-1');
    await user.click(within(firstItem).getByRole('button', { name: /marcar completado/i }));

    expect(screen.getByTestId('progress-summary')).toHaveTextContent(
      'Progreso: 2 de 4 entrenamientos completados'
    );
  });

  test('muestra error si falla la carga REST de entrenamientos', async () => {
    server.use(
      http.get('/api/workouts', () => {
        return HttpResponse.json({ message: 'Error interno' }, { status: 500 });
      })
    );

    render(<App />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no se pudieron cargar los entrenamientos/i
    );
  });

  test('muestra error si la consulta GraphQL devuelve errores', async () => {
    const user = userEvent.setup();
    server.use(
      graphql.query('GetWorkoutDetails', () => {
        return HttpResponse.json({
          errors: [{ message: 'Fallo al consultar GraphQL' }]
        });
      })
    );

    render(<App />);
    const firstItem = await screen.findByTestId('workout-item-1');
    await user.click(within(firstItem).getByRole('button', { name: /ver detalles/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /fallo al consultar graphql/i
    );
  });
});