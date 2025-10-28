// Variables globales
let carritoCount = 0;
let colorSeleccionado = "Titanio Natural";
let timeoutPreview; // Para el timeout de la vista previa
let imagenActiva; // Para guardar la imagen activa actual

// Inicialización cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Configurar miniaturas de imágenes
    configurarMiniaturas();
    
    // Configurar botones de descripción
    configurarDescripcion();
    
    // Configurar botón de resaltar precio
    configurarResaltarPrecio();
    
    // Configurar botón de agregar al carrito
    configurarAgregarCarrito();
    
    // Configurar selección de colores
    configurarColores();
});

// Configurar funcionalidad de miniaturas con vista previa
function configurarMiniaturas() {
    const miniaturas = document.querySelectorAll('.miniatura');
    const imagenGrande = document.getElementById('imagen-grande');
    const imagenPrincipalCont = document.querySelector('.imagen-principal');
    
    // Establecer la imagen activa inicial
    const miniaturaActiva = document.querySelector('.miniatura.activa');
    imagenActiva = miniaturaActiva.getAttribute('data-imagen');
    imagenGrande.src = imagenActiva;
    imagenGrande.alt = miniaturaActiva.querySelector('img').alt;
    
    miniaturas.forEach(miniatura => {
        // Click para cambiar imagen permanente
        miniatura.addEventListener('click', function() {
            // Remover clase activa de todas las miniaturas
            miniaturas.forEach(m => m.classList.remove('activa'));
            
            // Agregar clase activa a la miniatura clickeada
            this.classList.add('activa');
            
            // Cambiar la imagen principal permanentemente
            const nuevaImagen = this.getAttribute('data-imagen');
            imagenGrande.src = nuevaImagen;
            imagenGrande.alt = this.querySelector('img').alt;
            imagenActiva = nuevaImagen;
            
            // Remover cualquier vista previa activa
            clearTimeout(timeoutPreview);
            imagenPrincipalCont.classList.remove('preview-active');
            imagenGrande.classList.remove('vista-previa');
        });
        
        // Mouse enter para vista previa
        miniatura.addEventListener('mouseenter', function() {
            const imagenPreview = this.getAttribute('data-imagen');
            
            // Solo hacer vista previa si no es la imagen activa
            if (imagenPreview !== imagenActiva) {
                clearTimeout(timeoutPreview);
                imagenGrande.src = imagenPreview;
                imagenGrande.alt = this.querySelector('img').alt + ' (Vista previa)';
                imagenGrande.classList.add('vista-previa');
                imagenPrincipalCont.classList.add('preview-active');
            }
        });
        
        // Mouse leave para restaurar imagen activa
        miniatura.addEventListener('mouseleave', function() {
            const imagenPreview = this.getAttribute('data-imagen');
            
            // Solo restaurar si no es la imagen activa
            if (imagenPreview !== imagenActiva) {
                // Pequeño delay para mejor experiencia de usuario
                timeoutPreview = setTimeout(() => {
                    imagenGrande.src = imagenActiva;
                    const miniaturaActiva = document.querySelector('.miniatura.activa');
                    imagenGrande.alt = miniaturaActiva.querySelector('img').alt;
                    imagenGrande.classList.remove('vista-previa');
                    imagenPrincipalCont.classList.remove('preview-active');
                }, 200);
            }
        });
    });
    
    // Prevenir que el mouseleave se active cuando el mouse está sobre la imagen principal
    imagenPrincipalCont.addEventListener('mouseenter', function() {
        clearTimeout(timeoutPreview);
    });
    
    // Asegurar que se restaure al salir del área de imágenes
    imagenPrincipalCont.addEventListener('mouseleave', function() {
        timeoutPreview = setTimeout(() => {
            imagenGrande.src = imagenActiva;
            const miniaturaActiva = document.querySelector('.miniatura.activa');
            imagenGrande.alt = miniaturaActiva.querySelector('img').alt;
            imagenGrande.classList.remove('vista-previa');
            imagenPrincipalCont.classList.remove('preview-active');
        }, 300);
    });
}

// Configurar mostrar/ocultar descripción
function configurarDescripcion() {
    const btnMostrar = document.getElementById('btn-mostrar-desc');
    const btnOcultar = document.getElementById('btn-ocultar-desc');
    const descripcion = document.getElementById('descripcion');
    
    btnMostrar.addEventListener('click', function() {
        descripcion.classList.remove('oculta');
    });
    
    btnOcultar.addEventListener('click', function() {
        descripcion.classList.add('oculta');
    });
}

// Configurar resaltar precio
function configurarResaltarPrecio() {
    const btnResaltar = document.getElementById('btn-resaltar-precio');
    const precio = document.getElementById('precio-producto');
    
    btnResaltar.addEventListener('click', function() {
        // Alternar la clase 'resaltado'
        precio.classList.toggle('resaltado');
        
        // Cambiar el texto del botón según el estado
        if (precio.classList.contains('resaltado')) {
            btnResaltar.textContent = ' Precio Normal';
        } else {
            btnResaltar.textContent = ' Resaltar Precio';
        }
    });
}

// Configurar selección de colores
function configurarColores() {
    const colores = document.querySelectorAll('.color-option');
    
    colores.forEach(color => {
        color.addEventListener('click', function() {
            // Remover clase activo de todos los colores
            colores.forEach(c => c.classList.remove('activo'));
            
            // Agregar clase activo al color clickeado
            this.classList.add('activo');
            
            // Actualizar color seleccionado
            colorSeleccionado = this.getAttribute('data-color');
            
            // Mostrar notificación
            mostrarNotificacion(`Color seleccionado: ${colorSeleccionado}`);
        });
    });
}

// Configurar agregar al carrito
function configurarAgregarCarrito() {
    const btnAgregar = document.getElementById('btn-agregar-carrito');
    const cartCount = document.getElementById('cart-count');
    
    btnAgregar.addEventListener('click', function() {
        // Incrementar contador del carrito
        carritoCount++;
        cartCount.textContent = carritoCount;
        
        // Efecto visual de agregado
        btnAgregar.textContent = '✅ Agregado!';
        btnAgregar.style.backgroundColor = '#34c759';
        
        // Restaurar después de 1.5 segundos
        setTimeout(() => {
            btnAgregar.textContent = '🛒 Agregar al Carrito';
            btnAgregar.style.backgroundColor = '#007aff';
        }, 1500);
        
        // Mostrar notificación con detalles
        mostrarNotificacion(`iPhone 16 Pro Max (${colorSeleccionado}) agregado al carrito`);
    });
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #1d1d1f;
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
        border-left: 4px solid #007aff;
    `;
    
    // Agregar al documento
    document.body.appendChild(notificacion);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notificacion)) {
                document.body.removeChild(notificacion);
            }
        }, 300);
    }, 3000);
}

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);