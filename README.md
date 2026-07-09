# Gestión de Adopción de Perros

Aplicación web SPA desarrollada con **React** y **Bootstrap** para que un
refugio de perros de razas grandes administre la información de los
animales disponibles para adopción (Tema 3 — Evaluación Sumativa 03).

## Tecnologías

- React 19 + Vite
- Bootstrap 5 (clases CSS de Bootstrap, sin librerías adicionales como react-bootstrap)
- Hooks de React: `useState`, `useEffect`, `useMemo`
- Persistencia de datos con `LocalStorage`

## Funcionalidades

- **CRUD completo**: agregar, editar, eliminar y visualizar registros de perros.
- **Formulario de registro** con los campos: nombre, raza, edad, peso, estado
  de salud (Sano / En tratamiento / Vacunado) y estado de adopción
  (Disponible / Reservado / Adoptado).
- **Validaciones**:
  - Todos los campos son obligatorios.
  - La edad debe ser mayor que 0.
  - El peso debe ser mayor que 0.
  - Si el estado de salud es "En tratamiento", se muestra una alerta visual
    indicando que el animal requiere cuidados especiales (tanto en el
    formulario como en el listado).
- **Búsqueda** de registros por nombre o raza.
- **Paginación** de 5 registros por página.
- **Persistencia automática** en `LocalStorage`: los datos se recuperan al
  recargar la aplicación.
- **Diseño responsivo** utilizando el sistema de grillas y componentes de
  Bootstrap (navbar, cards, tabla responsiva, formularios, badges, paginación).

## Estructura del proyecto

```
src/
├── components/
│   ├── DogForm.jsx        # Formulario de alta/edición con validaciones
│   ├── DogList.jsx        # Tabla de registros con acciones editar/eliminar
│   ├── SearchBar.jsx      # Buscador por nombre o raza
│   └── Pagination.jsx     # Control de paginación
├── hooks/
│   └── useLocalStorage.js # Hook para sincronizar estado con LocalStorage
├── constants.js           # Opciones de selects y configuración
├── App.jsx                # Componente principal, maneja el estado global
└── main.jsx                # Punto de entrada, importa Bootstrap CSS
```

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Luego abre la URL que indica la terminal (por defecto `http://localhost:5173`).

## Compilar para producción

```bash
npm run build
```
