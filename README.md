# 🚀 Gestor de Tareas Pro

Aplicación web para la gestión de tareas personales, desarrollada con JavaScript vanilla y un diseño moderno con efecto glassmorphism.

## 🌐 Demo en vivo

👉 **[Ver aplicación desplegada](https://ignacio-cuevas.github.io/m5-abp/)**

---

## 📋 Descripción

**Gestor de Tareas Pro** es una aplicación de tipo CRUD que permite crear, leer, actualizar y eliminar tareas de forma interactiva. Las tareas se almacenan en `localStorage`, por lo que persisten entre sesiones del navegador. Cada tarea se enriquece visualmente con un avatar aleatorio obtenido de la API [Random User](https://randomuser.me/).

---

## ✨ Funcionalidades

- ✅ **Crear tareas** con título, responsable y descripción
- ✏️ **Editar tareas** a través de un modal interactivo
- 🔄 **Cambiar estado** de pendiente a finalizada
- 🗑️ **Eliminar tareas** finalizadas con confirmación
- 💾 **Persistencia** en `localStorage`
- 🖼️ **Avatares aleatorios** generados automáticamente vía API
- 📱 **Diseño responsive** adaptado a móviles y escritorio
- 🎨 **Glassmorphism** con micro-animaciones y transiciones suaves

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica |
| **CSS3** | Estilos personalizados, variables CSS, glassmorphism |
| **JavaScript (ES6+)** | Lógica de la aplicación con módulos ES |
| **Bootstrap 5** | Layout responsivo, componentes UI y modal |
| **Random User API** | Generación de avatares aleatorios |

---

## 📁 Estructura del proyecto

```
m5_abp_con_ia/
├── index.html                  # Página principal
├── README.md                   # Documentación del proyecto
└── assets/
    ├── css/
    │   └── style.css           # Estilos personalizados (glassmorphism, animaciones)
    ├── img/                    # Imágenes del proyecto
    └── js/
        ├── script.js           # Lógica principal (eventos, renderizado DOM)
        └── clases/
            ├── Tarea.js        # Clase Tarea (modelo de datos)
            └── GestorTareas.js # Clase GestorTareas (lógica CRUD + localStorage)
```

---

## 🏗️ Arquitectura de clases

### `Tarea`
Modelo de datos que representa una tarea individual.

| Propiedad | Tipo | Descripción |
|---|---|---|
| `id` | `string` | Identificador único (timestamp + random) |
| `titulo` | `string` | Título de la tarea |
| `descripcion` | `string` | Detalle de la tarea |
| `responsable` | `string` | Persona asignada |
| `avatar` | `string` | URL de la imagen del responsable |
| `estado` | `boolean` | `false` = pendiente, `true` = finalizada |

**Métodos:**
- `cambiarEstado()` — Alterna el estado de la tarea entre pendiente y finalizada.

### `GestorTareas`
Clase encargada de la gestión completa de las tareas con persistencia en `localStorage`.

**Métodos:**

| Método | Descripción |
|---|---|
| `agregarTarea(tarea)` | Agrega una nueva tarea al listado |
| `eliminarTarea(id)` | Elimina una tarea por su ID |
| `cambiarEstadoTarea(id)` | Cambia el estado de una tarea |
| `actualizarTarea(id, datos)` | Actualiza título, descripción y responsable |
| `tareasPendientes()` | Retorna las tareas con estado `false` |
| `tareasFinalizadas()` | Retorna las tareas con estado `true` |
| `guardarEnLocalStorage()` | Persiste las tareas en `localStorage` |
| `cargarDeLocalStorage()` | Recupera las tareas almacenadas |

---

## 🚀 Cómo ejecutar localmente

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Ignacio-Cuevas/m5-abp.git
   ```
2. Abre `index.html` en tu navegador o utiliza una extensión como **Live Server** en VS Code.

---

## 👤 Autor

**Ignacio Cuevas**

---

## 📄 Licencia

Este proyecto fue desarrollado como parte del módulo M5 — ABP con IA.
