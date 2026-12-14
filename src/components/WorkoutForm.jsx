import { useState } from 'react';

export function WorkoutForm({ onCreateWorkout }) {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('30');
  const [category, setCategory] = useState('Cardio');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Ingresa un título para el entrenamiento');
      return;
    }

    if (Number(duration) <= 0) {
      setError('La duración debe ser mayor a 0 minutos');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onCreateWorkout({
        title: trimmedTitle,
        duration: Number(duration),
        category
      });
      setTitle('');
      setDuration('30');
      setCategory('Cardio');
    } catch (err) {
      setError(err.message || 'Error al guardar el entrenamiento');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} aria-label="Registrar entrenamiento" noValidate>
      <h2>Registrar nuevo entrenamiento</h2>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      <div className="form-grid">
        <label>
          Título
          <input
            type="text"
            name="title"
            placeholder="Ej: Piernas y Glúteos"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Duración (min)
          <input
            type="number"
            name="duration"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </label>

        <label>
          Categoría
          <select
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Cardio">Cardio</option>
            <option value="Fuerza">Fuerza</option>
            <option value="Flexibilidad">Flexibilidad</option>
          </select>
        </label>
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Guardando...' : 'Agregar entrenamiento'}
      </button>
    </form>
  );
}