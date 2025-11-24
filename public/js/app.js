class UniversidadApp {
    constructor() {
        this.API_BASE = '/api';
        this.init();
    }

    async init() {
        await this.cargarEstudiantes();
    }

    async cargarEstudiantes() {
        try {
            const response = await fetch(`${this.API_BASE}/estudiantes`);
            
            if (!response.ok) {
                throw new Error('Error al cargar estudiantes');
            }

            const estudiantes = await response.json();
            this.mostrarEstudiantes(estudiantes);
            
        } catch (error) {
            this.mostrarError('Error al cargar los estudiantes: ' + error.message);
        }
    }

    mostrarEstudiantes(estudiantes) {
    const container = document.getElementById('estudiantes-list');
    const loading = document.getElementById('loading');
    
    loading.style.display = 'none';

    if (estudiantes.length === 0) {
        container.innerHTML = '<p>No hay estudiantes registrados.</p>';
        return;
    }

    container.innerHTML = estudiantes.map(estudiante => `
        <div class="estudiante-card">
            <h3>${estudiante.nombre}</h3>
            <div class="estudiante-info">
                <p><strong>CI:</strong> ${estudiante.ci}</p>
                <p><strong>Email:</strong> ${estudiante.email}</p>
            </div>
            <div class="estudiante-actions">
                <a href="/estudiante/${estudiante.id}" class="btn">Ver Notas</a>
                <a href="/editar-estudiante/${estudiante.id}" class="btn btn-warning">Editar</a>
            </div>
        </div>
    `).join('');
}
    mostrarError(mensaje) {
        const errorDiv = document.getElementById('error');
        const loading = document.getElementById('loading');
        
        loading.style.display = 'none';
        errorDiv.style.display = 'block';
        errorDiv.textContent = mensaje;
    }
}

// Inicializar la aplicación cuando se cargue la página
document.addEventListener('DOMContentLoaded', () => {
    new UniversidadApp();
});