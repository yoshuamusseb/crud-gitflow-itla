# CRUD Git Flow Project - ITLA Programación III

Este repositorio contiene la implementación práctica del proyecto CRUD funcional y la estrategia completa de ramificación con **Git Flow**, desarrollado para la asignatura de **Programación III (TDS-007)** del Instituto Tecnológico de Las Américas (ITLA).

## 👤 Datos del Estudiante
- **Estudiante:** Yoshua Pérez Musseb
- **Matrícula:** 2022-1031
- **Docente:** Kelyn Tejada Belliard
- **Cuatrimestre:** ITLA 2026-C2

---

## 🛠️ Descripción del Proyecto
La aplicación es un sistema interactivo de **Gestión de Tareas (CRUD)** que permite:
- **C**reate: Registrar nuevas tareas especificando título, categoría, estado y fecha.
- **R**ead: Visualizar y filtrar la lista de registros en tiempo real.
- **U**pdate: Editar y actualizar campos de cualquier tarea existente.
- **D**elete: Eliminar registros del sistema de forma segura.

---

## 🌿 Flujo de Trabajo Git Flow (15 Pull Requests Cerrados)

El repositorio implementa de forma estricta la metodología **Git Flow**, contando con las siguientes ramas principales y secundarias:

### Ramas Principales:
- `main`: Código de producción estable.
- `dev`: Rama de integración principal de desarrollo.
- `qa`: Rama de aseguramiento de calidad y pruebas.

### 5 Ramas de Características y Correcciones:
1. `feature/user-dashboard`: Vista de métricas e interfaz de gestión.
2. `feature/login-form`: Estructura del formulario de login y autenticación.
3. `feature/validate-user-input`: Validaciones de entrada y desinfectado de datos.
4. `feature/payment-api-integration`: Integración de API de pagos y pagos recurrentes.
5. `hotfix/fix-date-format`: Corrección de formato de fecha e insensibilidad a zonas horarias.

### Pull Requests (15 en total):
Cada una de las 5 ramas generó exactamente 3 Pull Requests cerrados (hacia `dev`, hacia `qa` y hacia `main`), acumulando un total de **15 Pull Requests fusionados (Merged/Closed)**.

---

## 🚀 Cómo Ejecutar el Proyecto Localmente

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/yoshuamusseb/crud-gitflow-itla.git
   cd crud-gitflow-itla
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor:
   ```bash
   npm start
   ```
4. Abrir en el navegador en `http://localhost:3000`.
