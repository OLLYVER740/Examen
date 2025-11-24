class RegistrarNota {
    constructor() {
        this.API_BASE = '/api';
        this.init();
    }

    async init() {
        await this.cargarEstudiantes();
        await this.cargarMaterias();
        this.configurarFormulario();
    }

    async cargarEstudiantes() {
        try {
            const response = await fetch(`${this.API_BASE}/estudiantes`);
            
            if (!response.ok) {
                throw new Error('Error al cargar estudiantes');
            }

            const estudiantes = await response.json();
            this.llenarSelect('estudiante', estudiantes, 'nombre');
            
        } catch (error) {
            this.mostrarError('Error al cargar estudiantes: ' + error.message);
        }
    }

    async cargarMaterias() {
        try {
            const response = await fetch(`${this.API_BASE}/materias`);
            
            if (!response.ok) {
                throw new Error('Error al cargar materias');
            }

            const materias = await response.json();
            this.llenarSelect('materia', materias, 'nombre');
            
        } catch (error) {
            this.mostrarError('Error al cargar materias: ' + error.message);
        }
    }

    llenarSelect(selectId, datos, campoTexto) {
        const select = document.getElementById(selectId);
        select.innerHTML = '<option value="">Seleccionar...</option>' + 
            datos.map(item => 
                `<option value="${item.id}">${item[campoTexto]}</option>`
            ).join('');
        
        document.getElementById('loading').style.display = 'none';
    }

    configurarFormulario() {
        const form = document.getElementById('nota-form');
        form.addEventListener('submit', (e) => this.enviarNota(e));
    }

    async enviarNota(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const notaData = {
            estudiante_id: formData.get('estudiante'),
            materia_id: formData.get('materia'),
            nota: parseFloat(formData.get('nota'))
        };

        // Validación frontend
        if (notaData.nota < 0 || notaData.nota > 100) {
            this.mostrarMensaje('La nota debe estar entre 0 y 100', 'error');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE}/notas`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(notaData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Error al registrar la nota');
            }

            this.mostrarMensaje('Nota registrada exitosamente', 'success');
            e.target.reset();
            
        } catch (error) {
            this.mostrarMensaje('Error: ' + error.message, 'error');
        }
    }

    mostrarMensaje(mensaje, tipo) {
        const messageDiv = document.getElementById('message');
        messageDiv.textContent = mensaje;
        messageDiv.className = `message ${tipo}`;
        messageDiv.style.display = 'block';

        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }

    mostrarError(mensaje) {
        const loading = document.getElementById('loading');
        loading.style.display = 'none';
        this.mostrarMensaje(mensaje, 'error');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new RegistrarNota();
});