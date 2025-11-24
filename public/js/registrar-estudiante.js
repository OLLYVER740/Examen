class RegistrarEstudiante {
    constructor() {
        this.API_BASE = '/api';
        this.configurarFormulario();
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
            if (!errorElement) {
                // Crear elemento de error si no existe
                const small = document.createElement('small');
                small.className = 'error-text';
                small.id = `${campo}-error`;
                input.parentNode.appendChild(small);
            }
            document.getElementById(`${campo}-error`).textContent = error;
            input.classList.add('error');
        } else {
            this.limpiarError(campo);
        }
    }

    limpiarError(campo) {
        const errorElement = document.getElementById(`${campo}-error`);
        const input = document.getElementById(campo);
        
        if (errorElement) {
            errorElement.textContent = '';
        }
        input.classList.remove('error');
    }

    configurarFormulario() {
        const form = document.getElementById('estudiante-form');
        form.addEventListener('submit', (e) => this.enviarEstudiante(e));
    }

    async enviarEstudiante(e) {
        e.preventDefault();
        
        // Validar todos los campos primero
        ['nombre', 'ci', 'email'].forEach(campo => this.validarCampo(campo));
        
        // Verificar si hay errores
        const errores = document.querySelectorAll('.error-text');
        const tieneErrores = Array.from(errores).some(el => el.textContent !== '');
        
        if (tieneErrores) {
            this.mostrarMensaje('Por favor corrige los errores en el formulario', 'error');
            return;
        }
        
        const formData = new FormData(e.target);
        const estudianteData = {
            nombre: formData.get('nombre').trim(),
            ci: formData.get('ci').trim(),
            email: formData.get('email').trim()
        };

        try {
            const response = await fetch(`${this.API_BASE}/estudiantes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(estudianteData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Error al registrar el estudiante');
            }

            this.mostrarMensaje('Estudiante registrado exitosamente', 'success');
            e.target.reset();
            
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
            messageDiv.style.display = 'none';
        }, 5000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new RegistrarEstudiante();
});