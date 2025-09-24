//Script Formulario Colabordores//
const validaciones = {
    
    nombre: (valor) => {
        if (!valor.trim()) {
            return { valido: false, mensaje: 'El nombre es obligatorio' };
        }
        if (valor.length < 2) {
            return { valido: false, mensaje: 'El nombre debe tener al menos 2 caracteres' };
        }
        if (valor.length > 50) {
            return { valido: false, mensaje: 'El nombre no puede exceder 50 caracteres' };
        }
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor)) {
            return { valido: false, mensaje: 'El nombre solo puede contener letras y espacios' };
        }
        return { valido: true, mensaje: '' };
    },

    
    apellidos: (valor) => {
        if (!valor.trim()) {
            return { valido: false, mensaje: 'Los apellidos son obligatorios' };
        }
        if (valor.length < 2) {
            return { valido: false, mensaje: 'Los apellidos deben tener al menos 2 caracteres' };
        }
        if (valor.length > 100) {
            return { valido: false, mensaje: 'Los apellidos no pueden exceder 100 caracteres' };
        }
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor)) {
            return { valido: false, mensaje: 'Los apellidos solo pueden contener letras y espacios' };
        }
        return { valido: true, mensaje: '' };
    },

   
    localidad: (valor) => {
        if (!valor.trim()) {
            return { valido: false, mensaje: 'La localidad es obligatoria' };
        }
        if (valor.length < 2) {
            return { valido: false, mensaje: 'La localidad debe tener al menos 2 caracteres' };
        }
        if (valor.length > 100) {
            return { valido: false, mensaje: 'La localidad no puede exceder 100 caracteres' };
        }
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s\-\.]+$/.test(valor)) {
            return { valido: false, mensaje: 'La localidad solo puede contener letras, espacios, guiones y puntos' };
        }
        return { valido: true, mensaje: '' };
    },

    
    provincia: (valor) => {
        if (!valor || valor === "") {
            return { valido: false, mensaje: 'Debes seleccionar una provincia' };
        }
        return { valido: true, mensaje: '' };
    },

    
    email: (valor) => {
        if (!valor.trim()) {
            return { valido: false, mensaje: 'El email es obligatorio' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(valor)) {
            return { valido: false, mensaje: 'Ingresa un email válido (ejemplo: nombre@dominio.com)' };
        }
        if (valor.length > 100) {
            return { valido: false, mensaje: 'El email no puede exceder 100 caracteres' };
        }
        return { valido: true, mensaje: '' };
    },

    colaboracion: () => {
        const colab1 = document.getElementById('colab1');
        const colab2 = document.getElementById('colab2');
        
        if (!colab1.checked && !colab2.checked) {
            return { valido: false, mensaje: 'Debes seleccionar al menos una forma de colaboración' };
        }
        return { valido: true, mensaje: '' };
    }
};


function mostrarError(campo, mensaje) {
    const input = document.getElementById(campo);
    if (!input) return;
    
    
    let errorDiv = document.getElementById(`${campo}-error`);
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.id = `${campo}-error`;
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            color: #d32f2f;
            font-size: 14px;
            margin-top: 5px;
            font-weight: bold;
            display: block;
        `;
        
    
        if (input.parentNode.tagName === 'TD') {
            input.parentNode.appendChild(errorDiv);
        } else {
            input.parentNode.insertBefore(errorDiv, input.nextSibling);
        }
    }
    
    
    input.style.cssText += `
        border: 2px solid #d32f2f !important;
        box-shadow: 0 0 5px rgba(211, 47, 47, 0.3);
    `;
    
    errorDiv.textContent = mensaje;
    errorDiv.style.display = 'block';
    
        const successDiv = document.getElementById(`${campo}-success`);
    if (successDiv) {
        successDiv.style.display = 'none';
    }
}

function mostrarExito(campo) {
    const input = document.getElementById(campo);
    if (!input) return;
    
    let successDiv = document.getElementById(`${campo}-success`);
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.id = `${campo}-success`;
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            color: #2e7d32;
            font-size: 14px;
            margin-top: 5px;
            font-weight: bold;
            display: block;
        `;
        
        if (input.parentNode.tagName === 'TD') {
            input.parentNode.appendChild(successDiv);
        } else {
            input.parentNode.insertBefore(successDiv, input.nextSibling);
        }
    }
    

    input.style.cssText += `
        border: 2px solid #2e7d32 !important;     
        box-shadow: 0 0 5px rgba(46, 125, 50, 0.3);
    `;
    
    successDiv.textContent = '✓ Válido';
    successDiv.style.display = 'block';
    
    const errorDiv = document.getElementById(`${campo}-error`);
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
}


function limpiarEstilos(campo) {
    const input = document.getElementById(campo);
    if (!input) return;
    
    
    input.style.border = '';
    input.style.backgroundColor = '';
    input.style.boxShadow = '';
    
    const errorDiv = document.getElementById(`${campo}-error`);
    const successDiv = document.getElementById(`${campo}-success`);
    
    if (errorDiv) errorDiv.style.display = 'none';
    if (successDiv) successDiv.style.display = 'none';
}


function mostrarErrorColaboracion(mensaje) {
    const colab1 = document.getElementById('colab1');
    const contenedorCheckbox = colab1.closest('tr');
    
    let errorDiv = document.getElementById('colaboracion-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.id = 'colaboracion-error';
        errorDiv.style.cssText = `
            color: #d32f2f;
            font-size: 14px;
            margin-top: 10px;
            font-weight: bold;
            text-align: center;
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #d32f2f;
        `;
        contenedorCheckbox.parentNode.insertBefore(errorDiv, contenedorCheckbox.nextSibling);
    }
    
    errorDiv.textContent = mensaje;
    errorDiv.style.display = 'block';
}


function mostrarExitoColaboracion() {
    const errorDiv = document.getElementById('colaboracion-error');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
    
    const colab1 = document.getElementById('colab1');
    const contenedorCheckbox = colab1.closest('tr');
    
    let successDiv = document.getElementById('colaboracion-success');
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.id = 'colaboracion-success';
        successDiv.style.cssText = `
            color: #2e7d32;
            font-size: 14px;
            margin-top: 10px;
            font-weight: bold;
            text-align: center;
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #2e7d32;
        `;
        contenedorCheckbox.parentNode.insertBefore(successDiv, contenedorCheckbox.nextSibling);
    }
    
    successDiv.textContent = '✓ Selección válida';
    successDiv.style.display = 'block';
}


function validarCampo(campo) {
    const input = document.getElementById(campo);
    if (!input) return false;
    
    const valor = input.value;
    const resultado = validaciones[campo](valor);
    
    if (resultado.valido) {
        mostrarExito(campo);
        return true;
    } else {
        mostrarError(campo, resultado.mensaje);
        return false;
    }
}


function validarColaboracion() {
    const resultado = validaciones.colaboracion();
    
    if (resultado.valido) {
        mostrarExitoColaboracion();
        return true;
    } else {
        mostrarErrorColaboracion(resultado.mensaje);
        return false;
    }
}


function validarFormulario() {
    let formularioValido = true;
    
    const campos = ['nombre', 'apellidos', 'localidad', 'provincia', 'correo'];
    
    campos.forEach(campo => {
       
        const tipoValidacion = campo === 'correo' ? 'email' : campo;
        
        const input = document.getElementById(campo);
        if (input) {
            const valor = input.value;
            const resultado = validaciones[tipoValidacion](valor);
            
            if (resultado.valido) {
                mostrarExito(campo);
            } else {
                mostrarError(campo, resultado.mensaje);
                formularioValido = false;
            }
        }
    });
    
   
    if (!validarColaboracion()) {
        formularioValido = false;
    }
    
    return formularioValido;
}


document.addEventListener('DOMContentLoaded', function() {
    
    const campos = ['nombre', 'apellidos', 'localidad', 'provincia', 'correo'];
    
 
    campos.forEach(campo => {
        const input = document.getElementById(campo);
        if (!input) return;
        
       
        input.addEventListener('blur', () => {
            if (input.value.trim() !== '') {
                validarCampo(campo === 'correo' ? 'email' : campo);
            }
        });
        
      
        input.addEventListener('input', () => {
            limpiarEstilos(campo);
        });
        
   
        if (campo === 'provincia') {
            input.addEventListener('change', () => {
                validarCampo('provincia');
            });
        }
    });
    
    
    const colab1 = document.getElementById('colab1');
    const colab2 = document.getElementById('colab2');
    
    if (colab1) {
        colab1.addEventListener('change', () => {
            validarColaboracion();
        });
    }
    
    if (colab2) {
        colab2.addEventListener('change', () => {
            validarColaboracion();
        });
    }
    
   
    const formulario = document.querySelector('.formul');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); 
                       
            if (validarFormulario()) {
                
                alert('¡Formulario válido! Gracias por unirte a Scream It Loud...');
                
                
                 this.submit();
                
                console.log('Formulario enviado correctamente');
            } else {
                alert('Por favor, corrige los errores en el formulario antes de enviarlo.');
                
               
                const primerError = document.querySelector('.error-message[style*="block"]');
                if (primerError) {
                    primerError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }
});



function limpiarTodoElFormulario() {
    const campos = ['nombre', 'apellidos', 'localidad', 'provincia', 'correo'];
    
    campos.forEach(campo => {
        limpiarEstilos(campo);
        const input = document.getElementById(campo);
        if (input) {
            if (input.tagName === 'SELECT') {
                input.selectedIndex = 0;
            } else {
                input.value = '';
            }
        }
    });
    

    const colab1 = document.getElementById('colab1');
    const colab2 = document.getElementById('colab2');
    if (colab1) colab1.checked = false;
    if (colab2) colab2.checked = false;
    
  
    const colaboracionError = document.getElementById('colaboracion-error');
    const colaboracionSuccess = document.getElementById('colaboracion-success');
    if (colaboracionError) colaboracionError.style.display = 'none';
    if (colaboracionSuccess) colaboracionSuccess.style.display = 'none';
}