import { http, graphql, HttpResponse } from 'msw';
import { workoutsStore, detailsStore } from './data';

export const handlers = [
  // API REST Mock: Listar entrenamientos
  http.get('/api/workouts', () => {
    return HttpResponse.json(workoutsStore, { status: 200 });
  }),

  // API REST Mock: Registrar nuevo entrenamiento
  http.post('/api/workouts', async ({ request }) => {
    const body = await request.json();
    const newId = String(Date.now());

    const newWorkout = {
      id: newId,
      title: body.title,
      duration: Number(body.duration),
      category: body.category,
      completed: false
    };

    workoutsStore.push(newWorkout);

    detailsStore[newId] = {
      workoutId: newId,
      caloriesBurned: Number(body.duration) * 8,
      exercises: [
        { name: `Calentamiento de ${body.category}`, reps: '1 serie x 5 min' },
        { name: `Bloque principal: ${body.title}`, reps: '3 series x 12 reps' },
        { name: 'Enfriamiento y elongación', reps: '1 serie x 5 min' }
      ]
    };

    return HttpResponse.json(newWorkout, { status: 201 });
  }),

  // API REST Mock: Marcar entrenamiento como completado/pendiente
  http.patch('/api/workouts/:id/toggle', ({ params }) => {
    const target = workoutsStore.find((w) => w.id === params.id);
    if (!target) {
      return HttpResponse.json({ message: 'Entrenamiento no encontrado' }, { status: 404 });
    }
    target.completed = !target.completed;
    return HttpResponse.json(target, { status: 200 });
  }),

  // API GraphQL Mock: Obtener detalles del entrenamiento
  graphql.query('GetWorkoutDetails', ({ variables }) => {
    const detail = detailsStore[variables.id];
    if (!detail) {
      return HttpResponse.json({
        errors: [{ message: 'Detalles no encontrados para este entrenamiento' }]
      });
    }
    return HttpResponse.json({
      data: {
        workoutDetails: detail
      }
    });
  })
];