export function WorkoutDetail({ workout, details, loading, error }) {
    if (!workout) {
      return (
        <section className="card detail-card" aria-label="Detalle del entrenamiento">
          <h2>Detalle del entrenamiento</h2>
          <p className="empty-state">
            Selecciona un entrenamiento para consultar sus ejercicios y calorías.
          </p>
        </section>
      );
    }
  
    return (
      <section className="card detail-card" aria-label="Detalle del entrenamiento">
        <h2>{workout.title}</h2>
        <p className="detail-subtitle">
          Categoría: <strong>{workout.category}</strong> | Duración:{' '}
          <strong>{workout.duration} min</strong>
        </p>
  
        {loading && <p>Cargando detalles desde GraphQL...</p>}
  
        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}
  
        {!loading && !error && details && (
          <div className="detail-content">
            <div className="calories-box">
              <span>Calorías quemadas estimadas:</span>
              <strong>{details.caloriesBurned} kcal</strong>
            </div>
  
            <h3>Ejercicios y repeticiones</h3>
            <ul className="exercise-list">
              {details.exercises.map((exercise, index) => (
                <li key={`${exercise.name}-${index}`}>
                  <span className="exercise-name">{exercise.name}</span>
                  <span className="exercise-reps">{exercise.reps}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    );
  }