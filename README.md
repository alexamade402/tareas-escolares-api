# Gestión de Tareas Escolares

## Descripción del proyecto

Este proyecto consiste en una aplicación web para la gestión de tareas escolares, desarrollada como práctica final del P4 de Desarrollo e Implementación de Soluciones Web y Multimedia.

La idea principal de este proyecto nació debido a que muchos estudiantes tienen dificultades para organizar sus tareas, recordar fechas de entrega y mantener un control adecuado de sus asignaciones. Por esa razón, decidí desarrollar una aplicación sencilla pero funcional que permita registrar, visualizar, editar, eliminar y buscar tareas escolares de manera más organizada y rápida.

El sistema funciona mediante una arquitectura moderna dividida en frontend y backend, donde ambas partes se comunican mediante una API REST. Además, los datos se almacenan en una base de datos MySQL alojada en Aiven.

El frontend fue desarrollado utilizando HTML, CSS, JavaScript y Bootstrap para lograr una interfaz más visual, organizada y responsive. Por otro lado, el backend fue desarrollado con Node.js y Express, permitiendo manejar toda la lógica de la aplicación y las conexiones con la base de datos.

Este proyecto me permitió comprender mejor cómo funciona una aplicación web completa conectada a una base de datos real en la nube.

---

# Objetivos del proyecto

## Objetivo general

Desarrollar una aplicación web funcional para gestionar tareas escolares utilizando tecnologías modernas de desarrollo web.

## Objetivos específicos

- Crear una API REST funcional.
- Implementar operaciones CRUD completas.
- Conectar una base de datos MySQL.
- Diseñar una interfaz visual sencilla y moderna.
- Permitir al usuario organizar mejor sus tareas.
- Aplicar conocimientos de frontend y backend.
- Implementar búsqueda de tareas.
- Utilizar Git y GitHub para el control de versiones.

---

# Tecnologías utilizadas

Durante el desarrollo del proyecto se utilizaron las siguientes tecnologías:

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Node.js
- Express
- MySQL
- Aiven
- Git
- GitHub
- Thunder Client
- Visual Studio Code

---

# Funcionalidades del sistema

La aplicación permite realizar las siguientes acciones:

- Crear tareas escolares.
- Mostrar todas las tareas guardadas.
- Editar tareas existentes.
- Eliminar tareas.
- Buscar tareas por título o materia.
- Seleccionar materias desde un menú desplegable.
- Guardar la información en una base de datos MySQL.
- Consumir datos desde una API REST.

---

# Estructura del proyecto

```txt
Tareas-escolares-apiMAÑON/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── css/
│   ├── js/
│   │   └── app.js
│   └── index.html
│
└── README.md
