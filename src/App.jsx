import { useEffect, useState } from 'react';
import {
  fetchWorkouts,
  createWorkout,
  toggleWorkoutStatus,
  fetchWorkoutDetails
} from './services/workoutService';
import { WorkoutForm } from './components/WorkoutForm';
import { WorkoutList } from './components/WorkoutList';
import { WorkoutDetail } from './components/WorkoutDetail';
import './styles.css';

const CATEGORIES = ['Todas', 'Cardio', 'Fuerza', 'Flexibilidad'];

export function App() {
  const [workouts, setWorkouts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [workoutDetails, setWorkoutDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadWorkouts() {
      setLoadingList(true);
      setListError('');
      try {
        const data = await fetchWorkouts();
        if (active) {
          setWorkouts(data);
        }
      } catch (err) {
        if (active) {
          setListError(err.message);
        }
      } finally {
        if (active) {
          setLoadingList(false);
        }
      }
    }

    loadWorkouts();
    return () => {
      active = false;
    };
  }, []);

  async function handleSelectWorkout(workout) {
    setSelectedWorkout(workout);
    setWorkoutDetails(null);
    setDetailsError('');
    setLoadingDetails(true);

    try {
      const details = await fetchWorkoutDetails(workout.id);
      setWorkoutDetails(details);
    } catch (err) {
      setDetailsError(err.message);
    } finally {
      setLoadingDetails(false);
    }
  }

  async function handleCreateWorkout(payload) {
    const created = await createWorkout(payload);
    setWorkouts((prev) => [...prev, created]);
  }

  async function handleToggleComplete(id) {
    try {
      const updated = await toggleWorkoutStatus(id);
      setWorkouts((prev) => prev.map((item) => (item.id === id ? updated : item)));
      if (selectedWorkout && selectedWorkout.id === id) {
        setSelectedWorkout(updated);
      }
    } catch (err) {
      setListError(err.message);
    }
  }

  const filteredWorkouts =
    selectedCategory === 'Todas'
      ? workouts
      : workouts.filter((w) => w.category === selectedCategory);

  const completedCount = workouts.filter((w) => w.completed).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>FitTrack - Plan de Entrenamientos</h1>
        <p className="progress-summary" data-testid="progress-summary">
          Progreso: <strong>{completedCount}</strong> de <strong>{workouts.length}</strong>{' '}
          entrenamientos completados
        </p>
      </header>

      <main className="main-layout">
        <section className="left-column">
          <WorkoutForm onCreateWorkout={handleCreateWorkout} />

          <div className="card">
            <div className="list-header">
              <h2>Entrenamientos disponibles</h2>
              <label className="filter-label">
                Filtrar por categoría
                <select
                  aria-label="Filtrar por categoría"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {loadingList && <p>Cargando entrenamientos...</p>}
            {listError && (
              <p className="error-text" role="alert">
                {listError}
              </p>
            )}
            {!loadingList && !listError && (
              <WorkoutList
                workouts={filteredWorkouts}
                selectedId={selectedWorkout?.id}
                onSelectWorkout={handleSelectWorkout}
                onToggleComplete={handleToggleComplete}
              />
            )}
          </div>
        </section>

        <aside className="right-column">
          <WorkoutDetail
            workout={selectedWorkout}
            details={workoutDetails}
            loading={loadingDetails}
            error={detailsError}
          />
        </aside>
      </main>
    </div>
  );
}

export default App;