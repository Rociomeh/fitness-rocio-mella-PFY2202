describe('Flujos E2E - FitTrack Seguimiento de Entrenamientos', () => {
    beforeEach(() => {
      cy.visit('/');
    });
  
    it('1. Carga y lista los entrenamientos iniciales desde la API REST mock', () => {
      cy.contains('h1', 'FitTrack - Plan de Entrenamientos').should('be.visible');
      cy.contains('HIIT Quemagrasa').should('be.visible');
      cy.contains('Fuerza Tren Superior').should('be.visible');
      cy.contains('Movilidad y Core').should('be.visible');
      cy.get('[data-testid="progress-summary"]').should(
        'contain',
        'Progreso: 1 de 3 entrenamientos completados'
      );
    });
  
    it('2. Filtra los entrenamientos disponibles por categoría', () => {
      cy.contains('HIIT Quemagrasa').should('be.visible');
      cy.get('select[aria-label="Filtrar por categoría"]').select('Fuerza');
  
      cy.contains('Fuerza Tren Superior').should('be.visible');
      cy.contains('HIIT Quemagrasa').should('not.exist');
      cy.contains('Movilidad y Core').should('not.exist');
    });
  
    it('3. Muestra detalles individuales desde la API GraphQL mock al seleccionar un entrenamiento', () => {
      cy.get('[data-testid="workout-item-1"]').within(() => {
        cy.contains('button', 'Ver detalles').click();
      });
  
      cy.contains('380 kcal').should('be.visible');
      cy.contains('Burpees').should('be.visible');
      cy.contains('4 series x 12 reps').should('be.visible');
    });
  
    it('4. Permite registrar un nuevo entrenamiento y visualizar sus detalles', () => {
      cy.get('input[name="title"]').type('Carrera Intervalos');
      cy.get('input[name="duration"]').clear().type('40');
      cy.get('select[name="category"]').select('Cardio');
      cy.contains('button', 'Agregar entrenamiento').click();
  
      cy.contains('Carrera Intervalos').should('be.visible');
      cy.get('[data-testid="progress-summary"]').should(
        'contain',
        'Progreso: 1 de 4 entrenamientos completados'
      );
  
      cy.contains('li', 'Carrera Intervalos').within(() => {
        cy.contains('button', 'Ver detalles').click();
      });
  
      cy.contains('320 kcal').should('be.visible');
      cy.contains('Bloque principal: Carrera Intervalos').should('be.visible');
    });
  
    it('5. Permite marcar un entrenamiento como completado y actualiza el progreso', () => {
      cy.get('[data-testid="workout-item-3"]').within(() => {
        cy.contains('Pendiente').should('be.visible');
        cy.contains('button', 'Marcar completado').click();
        cy.contains('Completado').should('be.visible');
      });
  
      cy.get('[data-testid="progress-summary"]').should(
        'contain',
        'Progreso: 2 de 3 entrenamientos completados'
      );
    });
  });