export function WorkoutList({
    workouts,
    selectedId,
    onSelectWorkout,
    onToggleComplete
  }) {
    if (workouts.length === 0) {
      return (
        <p className="empty-state">
          No hay entrenamientos disponibles para esta categoría.
        </p>
      );
    }
  
    return (
      <ul className="workout-list" aria-label="Lista de entrenamientos">
        {workouts.map((workout) => {
          const isSelected = workout.id === selectedId;
          return (
            <li
              key={workout.id}
              className={`workout-item ${isSelected ? 'selected' : ''} ${
                workout.completed ? 'completed' : ''
              }`}
              data-testid={`workout-item-${workout.id}`}
            >
              <div className="workout-info">
                <h3>{workout.title}</h3>
                <p className="workout-meta">
                  <span className="badge">{workout.category}</span>
                  <span>{workout.duration} min</span>
                  <span className="status-label">
                    {workout.completed ? 'Completado' : 'Pendiente'}
                  </span>
                </p>
              </div>
              <div className="workout-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onSelectWorkout(workout)}
                >
                  Ver detalles
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => onToggleComplete(workout.id)}
                >
                  {workout.completed ? 'Marcar pendiente' : 'Marcar completado'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    );
  }