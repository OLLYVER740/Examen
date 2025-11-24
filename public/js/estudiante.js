class VerNotasEstudiante {
    constructor() {
        this.API_BASE = '/api';
        this.estudianteId = this.obtenerIdEstudiante();
        this.init();
    }

    obtenerIdEstudiante() {
        const path = window.location.pathname;
        const match = path.match(/\/estudiante\/(\d+)/);
        return match ? match[1] : null;
    }

    async init() {
        if (!this.estudianteId) {
            this.mostrarError('ID de estudiante no válido');
            return;
        }

        await this.cargarNotasEstudiante();
    }

    async cargarNotasEstudiante() {
        try {
            console.log('Cargando notas para estudiante ID:', this.estudianteId);
            
            const response = await fetch(`${this.API_BASE}/notas/estudiante/${this.estudianteId}`);
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            console.log('Datos recibidos:', data);
            this.mostrarNotas(data);
            
        } catch (error) {
            console.error('Error al cargar notas:', error);
            this.mostrarError('Error al cargar las notas: ' + error.message);
        }
    }

    mostrarNotas(data) {
        const loading = document.getElementById('loading');
        const content = document.getElementById('notas-content');
        const studentInfo = document.getElementById('student-info');
        const notasBody = document.getElementById('notas-body');
        const promedioDiv = document.getElementById('promedio');

        loading.style.display = 'none';

        // Verificar si hay datos
        if (!data || !data.notas) {
            this.mostrarError('No se pudieron cargar los datos del estudiante');
            return;
        }

        // Mostrar información del estudiante
        if (data.notas && data.notas.length > 0) {
            const estudiante = data.notas[0];
            studentInfo.innerHTML = `
                <h2>${estudiante.estudiante_nombre}</h2>
            `;
        } else {
            studentInfo.innerHTML = `
                <h2>Estudiante ID: ${this.estudianteId}</h2>
                <p>No se encontró información adicional del estudiante</p>
            `;
        }

        // Mostrar notas
        if (data.notas && data.notas.length > 0) {
            notasBody.innerHTML = data.notas.map(nota => `
                <tr>
                    <td>${nota.materia_nombre}</td>
                    <td>${nota.nota}</td>
                </tr>
            `).join('');
            
            content.style.display = 'block';
        } else {
            notasBody.innerHTML = '<tr><td colspan="2" style="text-align: center;">No hay notas registradas para este estudiante</td></tr>';
            content.style.display = 'block';
        }

        // Mostrar promedio
        if (data.promedio) {
            promedioDiv.innerHTML = `
                <strong>Promedio General: ${data.promedio}</strong>
            `;
        } else {
            promedioDiv.innerHTML = `
                <strong>No hay promedio disponible</strong>
            `;
        }
    }

    mostrarError(mensaje) {
        const loading = document.getElementById('loading');
        const errorDiv = document.getElementById('error');
        
        loading.style.display = 'none';
        errorDiv.style.display = 'block';
        errorDiv.textContent = mensaje;
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new VerNotasEstudiante();
});