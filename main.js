//script Formulario bandas//

function validarformulario() {
    const banda = document.getElementById('banda');
    const localidad = document.getElementById('localidad');
    const provincia = document.getElementById('provincia');
    const email = document.getElementById('email');
    const historia = document.getElementById('historia');
    const discos = document.getElementsByName('discos');
    
    let errores = [];
    
    if (!banda.value.trim()) {
        errores.push('Falta el nombre de la banda');
        banda.style.borderColor = 'red';
    } else {
        banda.style.borderColor = '';
    }
    
    if (!localidad.value.trim()) {
        errores.push('Falta la población');
        localidad.style.borderColor = 'red';
    } else {
        localidad.style.borderColor = '';
    }
    
    if (!provincia.value) {
        errores.push('Falta seleccionar la provincia');
        provincia.style.borderColor = 'red';
    } else {
        provincia.style.borderColor = '';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        errores.push('Falta el email');
        email.style.borderColor = 'red';
    } else if (!emailRegex.test(email.value.trim())) {
        errores.push('El email no es válido');
        email.style.borderColor = 'red';
    } else {
        email.style.borderColor = '';
    }
    
    if (!historia.value.trim()) {
        errores.push('Falta la historia de la banda');
        historia.style.borderColor = 'red';
    } else if (historia.value.length > 300) {
        errores.push('La historia es demasiado larga (máximo 300 caracteres)');
        historia.style.borderColor = 'red';
    } else {
        historia.style.borderColor = '';
    }
    
    let discosSeleccionado = false;
    for (let i = 0; i < discos.length; i++) {
        if (discos[i].checked) {
            discosSeleccionado = true;
            break;
        }
    }
    if (!discosSeleccionado) {
        errores.push('Falta indicar si han publicado trabajos');
    }
    
    if (errores.length > 0) {
        mostrarMensaje('Campos incompletos:\n\n• ' + errores.join('\n• '), 'error');
        return false;
    }
    
    mostrarMensaje('¡Formulario completo!\nEnviando en 3 segundos...', 'exito');
    
    setTimeout(() => {
        document.querySelector('.formul').submit();
    }, 3000);
    
    return false;
}

function mostrarMensaje(mensaje, tipo) {
    const mensajeAnterior = document.getElementById('mensaje-formulario');
    if (mensajeAnterior) {
        mensajeAnterior.remove();
    }
    
    const divMensaje = document.createElement('div');
    divMensaje.id = 'mensaje-formulario';
    divMensaje.textContent = mensaje;
    
    divMensaje.style.position = 'fixed';
    divMensaje.style.top = '20px';
    divMensaje.style.left = '50%';
    divMensaje.style.transform = 'translateX(-50%)';
    divMensaje.style.padding = '20px 30px';
    divMensaje.style.borderRadius = '8px';
    divMensaje.style.fontWeight = 'bold';
    divMensaje.style.fontSize = '16px';
    divMensaje.style.zIndex = '9999';
    divMensaje.style.maxWidth = '90%';
    divMensaje.style.textAlign = 'center';
    divMensaje.style.boxShadow = '0 6px 12px rgba(0,0,0,0.3)';
    divMensaje.style.whiteSpace = 'pre-line';
    
    if (tipo === 'error') {
        divMensaje.style.backgroundColor = '#ff4757';
        divMensaje.style.color = 'white';
        divMensaje.style.border = '2px solid #ff3742';
    } else if (tipo === 'exito') {
        divMensaje.style.backgroundColor = '#2ed573';
        divMensaje.style.color = 'white';
        divMensaje.style.border = '2px solid #26d962';
    }
    
    document.body.appendChild(divMensaje);
    
    setTimeout(() => {
        if (divMensaje && divMensaje.parentNode) {
            divMensaje.style.opacity = '0';
            divMensaje.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                divMensaje.remove();
            }, 500);
        }
    }, tipo === 'error' ? 10000 : 4000);
}

function limpiarErroresAlEscribir() {
    const campos = ['banda', 'localidad', 'provincia', 'email', 'historia'];
    
    campos.forEach(campo => {
        const elemento = document.getElementById(campo);
        if (elemento) {
            elemento.addEventListener('input', function() {
                this.style.borderColor = '';
            });
            
            elemento.addEventListener('change', function() {
                this.style.borderColor = '';
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    limpiarErroresAlEscribir();
});