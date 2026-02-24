function generarIdUnico() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `${timestamp}_${random}`;
}


export default class Tarea {
    constructor(titulo, descripcion, responsable, avatar = "", id = null) {
        this.id = id || generarIdUnico();
        this.estado = false;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.responsable = responsable;
        this.avatar = avatar;
    };

    cambiarEstado() {
        this.estado = !this.estado;
    }
}