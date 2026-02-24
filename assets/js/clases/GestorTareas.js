import Tarea from "./Tarea.js";

export default class GestorTareas {
    constructor() {
        this.tareas = this.cargarDeLocalStorage();
    };

    agregarTarea(tarea) {
        this.tareas.push(tarea);
        this.guardarEnLocalStorage();
        return this.tareas.length;
    };

    eliminarTarea(id) {
        let index = this.tareas.findIndex(tarea => tarea.id == id);
        if (index >= 0) {
            this.tareas.splice(index, 1);
            this.guardarEnLocalStorage();
            return index;
        }
    };

    cambiarEstadoTarea(id) {
        let tareaFound = this.tareas.find(tarea => tarea.id == id);
        if (tareaFound) {
            tareaFound.cambiarEstado();
            this.guardarEnLocalStorage();
            return true;
        }
    };

    actualizarTarea(id, nuevosDatos) {
        let index = this.tareas.findIndex(tarea => tarea.id == id);
        if (index >= 0) {
            const { titulo, descripcion, responsable } = nuevosDatos;
            this.tareas[index].titulo = titulo;
            this.tareas[index].descripcion = descripcion;
            this.tareas[index].responsable = responsable;
            this.guardarEnLocalStorage();
            return true;
        }
        return false;
    }

    tareasFinalizadas() {
        return this.tareas.filter(tarea => tarea.estado == true);
    };

    tareasPendientes() {
        return this.tareas.filter(tarea => tarea.estado == false);
    }

    guardarEnLocalStorage() {
        localStorage.setItem("tareas", JSON.stringify(this.tareas));
    }

    cargarDeLocalStorage() {
        const tareasGuardadas = localStorage.getItem("tareas");
        if (tareasGuardadas) {
            const tareasSimples = JSON.parse(tareasGuardadas);
            return tareasSimples.map(t => {
                const nuevaTarea = new Tarea(t.titulo, t.descripcion, t.responsable, t.avatar, t.id);
                nuevaTarea.estado = t.estado;
                return nuevaTarea;
            });
        }
        return [];
    }
}