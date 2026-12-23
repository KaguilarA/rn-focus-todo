# Presentar Focus en una entrevista

## Demo de tres minutos

Crear, filtrar, completar y eliminar tareas; revisar el progreso. Recarga para enseñar la persistencia. Explica que es una demo de portafolio y que no incluye sincronización ni autenticación.

## Recorrido de código

1. [App.tsx](../App.tsx): proveedores y límite lazy.
2. [Pantalla](../src/screens/tasks/readme.md): composición nativa.
3. [Hooks](../src/hooks/tasks/readme.md): estado y acciones.
4. [Servicios](../src/services/tasks/readme.md): reglas comprobables sin React.
5. [Pruebas](../tests/readme.md): casos concretos y límites.

## Decisión que puedes defender

Los IDs identifican tareas y las operaciones devuelven listas nuevas. El snapshot conserva título y estado de completado.

El almacenamiento no se supone válido: se comprueba antes de habilitar cambios y se muestra recuperación explícita ante error. Explica cómo migrarías el snapshot en lugar de cambiar la clave.

## Qué no afirmar

Los checks y bundles no son evidencia de pruebas en teléfono ni de rendimiento medido. Consulta [VALIDATION.md](VALIDATION.md) y diferencia trabajo implementado de las mejoras que propondrías.
