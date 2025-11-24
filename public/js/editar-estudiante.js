class EditarEstudiante {
    constructor() {
        this.API_BASE = '/api';
        this.estudianteId = this.obtenerIdEstudiante();
        this.init();
    }

    obtenerIdEstudiante() {
        const path = window.location.pathname;
        const match = path.match(/\/editar-estudiante\/(\d+)/);
        return match ? match[1] : null;
    }

    async init() {
        if (!this.estudianteId) {
            this.mostrarMensaje('ID de estudiante no válido', 'error');
            return;
        }

        await this.cargarEstudiante();
        this.configurarFormulario();
    }

    async cargarEstudiante() {
        try {
            const response = await fetch(`${this.API_BASE}/estudiantes/${this.estudianteId}`);
            
            if (!response.ok) {
                throw new Error('Error al cargar datos del estudiante');
            }

            const estudiante = await response.json();
            this.llenarFormulario(estudiante);
            
        } catch (error) {
            this.mostrarMensaje('Error: ' + error.message, 'error');
        }
    }

    llenarFormulario(estudiante) {
        document.getElementById('nombre').value = estudiante.nombre;
        document.getElementById('ci').value = estudiante.ci;
        document.getElementById('email').value = estudiante.email;
        
        document.getElementById('loading').style.display = 'none';
    }

    configurarFormulario() {
        const form = document.getElementById('estudiante-form');
        form.addEventListener('submit', (e) => this.actualizarEstudiante(e));

        const btnEliminar = document.getElementById('btn-eliminar');
        btnEliminar.addEventListener('click', () => this.eliminarEstudiante());

        // Validación en tiempo real
        this.configurarValidaciones();
    }

    configurarValidaciones() {
        const campos = ['nombre', 'ci', 'email'];
        
        campos.forEach(campo => {
            const input = document.getElementById(campo);
            input.addEventListener('blur', () => this.validarCampo(campo));
            input.addEventListener('input', () => this.limpiarError(campo));
        });
    }

    validarCampo(campo) {
        const input = document.getElementById(campo);
        const value = input.value.trim();
        const errorElement = document.getElementById(`${campo}-error`);

        this.limpiarError(campo);

        let error = '';

        switch(campo) {
            case 'nombre':
                if (!value) {
                    error = 'El nombre es obligatorio';
                } else if (value.length < 2) {
                    error = 'El nombre debe tener al menos 2 caracteres';
                }
                break;
            case 'ci':
                if (!value) {
                    error = 'La cédula es obligatoria';
                } else if (!/^\d{5,15}$/.test(value)) {
                    error = 'La cédula debe contener solo números (5-15 dígitos)';
                }
                break;
            case 'email':
                if (!value) {
                    error = 'El email es obligatorio';
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    error = 'El formato del email no es válido';
                }
                break;
        }

        if (error) {
            errorElement.textContent = error;
            input.classList.add('error');
        }
    }

    limpiarError(campo) {
        const errorElement = document.getElementById(`${campo}-error`);
        const input = document.getElementById(campo);
        
        errorElement.textContent = '';
        input.classList.remove('error');
    }

    async actualizarEstudiante(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const estudianteData = {
            nombre: formData.get('nombre').trim(),
            ci: formData.get('ci').trim(),
            email: formData.get('email').trim()
        };

        // Validar todos los campos
        ['nombre', 'ci', 'email'].forEach(campo => this.validarCampo(campo));
        
        // Verificar si hay errores
        const errores = document.querySelectorAll('.error-text');
        const tieneErrores = Array.from(errores).some(el => el.textContent !== '');
        
        if (tieneErrores) {
            this.mostrarMensaje('Por favor corrige los errores en el formulario', 'error');
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE}/estudiantes/${this.estudianteId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(estudianteData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || result.errors?.join(', ') || 'Error al actualizar el estudiante');
            }

            this.mostrarMensaje('Estudiante actualizado exitosamente', 'success');
            
        } catch (error) {
            this.mostrarMensaje('Error: ' + error.message, 'error');
        }
    }

    async eliminarEstudiante() {
        const confirmacion = confirm('¿Estás seguro de que quieres eliminar este estudiante? Esta acción no se puede deshacer.');
        
        if (!confirmacion) {
            return;
        }

        try {
            const response = await fetch(`${this.API_BASE}/estudiantes/${this.estudianteId}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Error al eliminar el estudiante');
            }

            this.mostrarMensaje('Estudiante eliminado exitosamente', 'success');
            
            // Redirigir al home después de 2 segundos
            setTimeout(() => {
                window.location.href = '/';
            }, 2000);
            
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
            if (tipo !== 'success') {
                messageDiv.style.display = 'none';
            }
        }, 5000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EditarEstudiante();
});