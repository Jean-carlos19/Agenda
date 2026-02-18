const API_URL = "http://www.raydelto.org/agenda.php";

// Elementos del DOM
const btnVer = document.getElementById('btn-ver-contactos');
const modal = document.getElementById('modal-contactos');
const btnCerrar = document.getElementById('cerrar-modal');
const listaApi = document.getElementById('lista-api');
const formulario = document.getElementById('form-agenda');

// --- 1. FUNCIÓN PARA MOSTRAR LOS DATOS ---
async function mostrarContactos() {
    listaApi.innerHTML = "<p>Cargando contactos...</p>";
    modal.classList.remove('oculto'); // Mostramos el modal primero

    try {
        const respuesta = await fetch(API_URL);
        const contactos = await respuesta.json();
        
        listaApi.innerHTML = ""; // Limpiamos el "Cargando..."

        contactos.forEach(persona => {
            const card = document.createElement('div');
            card.className = 'contacto-card';
            card.innerHTML = `
                <div style="padding: 15px; border-bottom: 1px solid #eee; text-align: left;">
                    <p style="margin: 0; color: #333; font-weight: bold;">${persona.nombre} ${persona.apellido}</p>
                    <p style="margin: 5px 0 0; color: #666; font-size: 0.9em;">📞 ${persona.telefono}</p>
                </div>
            `;
            listaApi.appendChild(card);
        });
    } catch (error) {
        listaApi.innerHTML = "<p style='color:red;'>Error al conectar con la agenda.</p>";
        console.error("Error:", error);
    }
}

// --- 2. EVENTOS DE CLIC ---

// Abrir el modal al dar clic al botón
btnVer.addEventListener('click', (e) => {
    e.preventDefault(); // Por seguridad, para que no recargue
    mostrarContactos();
});

// Cerrar el modal al dar clic en la X
btnCerrar.onclick = () => modal.classList.add('oculto');

// Cerrar el modal si el usuario hace clic fuera de la caja blanca
window.onclick = (event) => {
    if (event.target == modal) {
        modal.classList.add('oculto');
    }
}

// --- 3. GUARDAR CONTACTOS (POST) ---
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nuevoContacto = {
        nombre: document.getElementById('input-name').value,
        apellido: document.getElementById('input-apellido').value,
        telefono: document.getElementById('input-telefono').value
    };


    try {
        await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(nuevoContacto)
        });
        alert("¡Contacto guardado con éxito!");
        formulario.reset();
    } catch (error) {
        alert("Hubo un error al guardar.");
    }
});