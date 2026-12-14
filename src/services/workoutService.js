const WORKOUT_DETAILS_QUERY = `
  query GetWorkoutDetails($id: ID!) {
    workoutDetails(id: $id) {
      workoutId
      caloriesBurned
      exercises {
        name
        reps
      }
    }
  }
`;

export async function fetchWorkouts() {
  const response = await fetch('/api/workouts');
  if (!response.ok) {
    throw new Error('No se pudieron cargar los entrenamientos');
  }
  return response.json();
}

export async function createWorkout(payload) {
  const response = await fetch('/api/workouts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error('No se pudo registrar el entrenamiento');
  }
  return response.json();
}

export async function toggleWorkoutStatus(id) {
  const response = await fetch(`/api/workouts/${id}/toggle`, {
    method: 'PATCH'
  });
  if (!response.ok) {
    throw new Error('No se pudo actualizar el estado del entrenamiento');
  }
  return response.json();
}

export async function fetchWorkoutDetails(workoutId) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: WORKOUT_DETAILS_QUERY,
      variables: { id: workoutId }
    })
  });

  if (!response.ok) {
    throw new Error('Error de conexión con la API GraphQL');
  }

  const result = await response.json();
  if (result.errors && result.errors.length > 0) {
    throw new Error(result.errors[0].message);
  }

  return result.data.workoutDetails;
}