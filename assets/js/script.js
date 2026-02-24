import GestorTareas from "./clases/GestorTareas.js";
import Tarea from "./clases/Tarea.js";

// --- Configuración Inicial ---
const gestorTareas = new GestorTareas();
let modalEditar;

// --- Funciones de Utilidad ---

const fetchRandomUserAvatar = async () => {
    try {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        return data.results[0].picture.large;
    } catch (error) {
        console.error("Error fetching random user:", error);
        return "https://via.placeholder.com/150"; // Fallback
    }
};

const createCardHtml = (tarea) => {
    const { id, titulo, descripcion, responsable, avatar, estado } = tarea;
    const borderClass = estado ? "card-finished" : "card-pending";
    const btnColor = estado ? "btn-outline-danger" : "btn-outline-success";
    const btnText = estado ? "Eliminar" : "Finalizar";
    const actionFunc = estado ? `eliminarTarea('${id}')` : `finalizarTarea('${id}')`;

    return `
        <div class="col fade-in">
            <div class="card h-100 task-card ${borderClass}">
                <div class="card-body">
                    <div class="d-flex align-items-center mb-3">
                        <img src="${avatar}" class="rounded-circle avatar-img me-3" alt="${responsable}">
                        <div>
                            <h6 class="card-subtitle text-muted small">${responsable}</h6>
                            <h5 class="card-title mb-0">${titulo}</h5>
                        </div>
                    </div>
                    <p class="card-text text-secondary">${descripcion}</p>
                </div>
                <div class="card-footer bg-white border-0 d-flex gap-2">
                    <button class="btn btn-sm btn-outline-primary flex-grow-1" onclick="abrirModalEditar('${id}')">
                        Editar
                    </button>
                    <button class="btn btn-sm ${btnColor} flex-grow-1" onclick="${actionFunc}">
                        ${btnText}
                    </button>
                </div>
            </div>
        </div>
    `;
};

// --- Renderizado (Performance Optimizada) ---

const dibujarTareasDom = () => {
    const pendientes = gestorTareas.tareasPendientes();
    const finalizadas = gestorTareas.tareasFinalizadas();

    // Actualizar contadores
    document.getElementById("cantidadPendientes").innerText = pendientes.length;
    document.getElementById("cantidadFinalizadas").innerText = finalizadas.length;

    // Renderizar pendientes
    const containerPendientes = document.getElementById("listaPendientes");
    containerPendientes.innerHTML = pendientes.map(t => createCardHtml(t)).join('');

    // Renderizar finalizadas
    const containerFinalizadas = document.getElementById("listaFinalizadas");
    containerFinalizadas.innerHTML = finalizadas.map(t => createCardHtml(t)).join('');
};

// --- Acciones Globales ---

window.finalizarTarea = (id) => {
    gestorTareas.cambiarEstadoTarea(id);
    dibujarTareasDom();
};

window.eliminarTarea = (id) => {
    if (confirm("¿Seguro quieres eliminar esta tarea?")) {
        gestorTareas.eliminarTarea(id);
        dibujarTareasDom();
    }
};

window.abrirModalEditar = (id) => {
    const tarea = gestorTareas.tareas.find(t => t.id === id);
    if (!tarea) return;

    document.getElementById("editTaskId").value = tarea.id;
    document.getElementById("editTitulo").value = tarea.titulo;
    document.getElementById("editResponsable").value = tarea.responsable;
    document.getElementById("editDescripcion").value = tarea.descripcion;

    modalEditar.show();
};

// --- Eventos ---

const formAddTarea = document.querySelector("#formAddTarea");
formAddTarea.addEventListener("submit", async (event) => {
    event.preventDefault();

    const btn = document.getElementById("btnCrear");
    const btnText = document.getElementById("btnText");
    const spinner = document.getElementById("btnSpinner");

    // UI Loading state
    btn.disabled = true;
    btnText.innerText = "Cargando...";
    spinner.classList.remove("d-none");

    const dataForm = new FormData(formAddTarea);
    const avatar = await fetchRandomUserAvatar();

    const nuevaTarea = new Tarea(
        dataForm.get("titulo"),
        dataForm.get("descripcion"),
        dataForm.get("responsable"),
        avatar
    );

    gestorTareas.agregarTarea(nuevaTarea);

    // UI Reset
    btn.disabled = false;
    btnText.innerText = "Crear Tarea";
    spinner.classList.add("d-none");
    formAddTarea.reset();

    dibujarTareasDom();
});

const formEditTarea = document.querySelector("#formEditTarea");
formEditTarea.addEventListener("submit", (event) => {
    event.preventDefault();

    const id = document.getElementById("editTaskId").value;
    const datos = {
        titulo: document.getElementById("editTitulo").value,
        responsable: document.getElementById("editResponsable").value,
        descripcion: document.getElementById("editDescripcion").value
    };

    if (gestorTareas.actualizarTarea(id, datos)) {
        modalEditar.hide();
        dibujarTareasDom();
    }
});

// --- Inicio de la App ---

document.addEventListener("DOMContentLoaded", () => {
    modalEditar = new bootstrap.Modal(document.getElementById('modalEditarTarea'));

    // Si no hay tareas, podemos cargar unas semillas opcionalmente
    if (gestorTareas.tareas.length === 0) {
        // ...
    }
    dibujarTareasDom();
});