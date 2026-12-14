const initialWorkouts = [
    {
      id: '1',
      title: 'HIIT Quemagrasa',
      duration: 30,
      category: 'Cardio',
      completed: false
    },
    {
      id: '2',
      title: 'Fuerza Tren Superior',
      duration: 45,
      category: 'Fuerza',
      completed: true
    },
    {
      id: '3',
      title: 'Movilidad y Core',
      duration: 25,
      category: 'Flexibilidad',
      completed: false
    }
  ];
  
  const initialDetails = {
    '1': {
      workoutId: '1',
      caloriesBurned: 380,
      exercises: [
        { name: 'Burpees', reps: '4 series x 12 reps' },
        { name: 'Mountain Climbers', reps: '4 series x 30 seg' },
        { name: 'Jumping Jacks', reps: '4 series x 40 reps' }
      ]
    },
    '2': {
      workoutId: '2',
      caloriesBurned: 310,
      exercises: [
        { name: 'Flexiones de pecho', reps: '4 series x 15 reps' },
        { name: 'Remo con mancuernas', reps: '4 series x 12 reps' },
        { name: 'Press de hombros', reps: '3 series x 10 reps' }
      ]
    },
    '3': {
      workoutId: '3',
      caloriesBurned: 150,
      exercises: [
        { name: 'Plancha abdominal', reps: '3 series x 45 seg' },
        { name: 'Estiramiento gato-vaca', reps: '3 series x 10 reps' },
        { name: 'Puente de glúteos', reps: '3 series x 15 reps' }
      ]
    }
  };
  
  export let workoutsStore = [];
  export let detailsStore = {};
  
  export function resetMockData() {
    workoutsStore = initialWorkouts.map((item) => ({ ...item }));
    detailsStore = JSON.parse(JSON.stringify(initialDetails));
  }
  
  resetMockData();