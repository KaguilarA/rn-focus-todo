# Datos y persistencia de Focus

## Snapshot local

| Dato            | Valor                                               |
| --------------- | --------------------------------------------------- |
| Clave existente | `focus.tasks.v1`                                    |
| Forma           | `Task[]` serializado como JSON                      |
| Contratos       | [contracts/tasks](../src/contracts/tasks/readme.md) |
| Reglas          | [services/tasks](../src/services/tasks/readme.md)   |

Los IDs identifican tareas y las operaciones devuelven listas nuevas. El snapshot conserva título y estado de completado.

## Lectura, escritura y recuperación

[usePersistentState](../src/hooks/storage/use-persistent-state.ts) lee el snapshot y ejecuta el validador antes de habilitar mutaciones. Solo una clave ausente usa el estado inicial. Un error de lectura/JSON/validación muestra un aviso y no sustituye automáticamente el contenido ilegible.

Las escrituras pasan por [snapshot.service.ts](../src/services/storage/snapshot.service.ts) y una cola de promesas. Esto ordena escrituras de esa instancia del hook; no implementa bloqueo entre pestañas, transacciones entre dispositivos ni sincronización con servidor. Un error de escritura se comunica en la UI.

Restablecer es una decisión explícita que vuelve al snapshot inicial y lo escribe; puede reemplazar datos anteriores. Antes de cambiar el formato, define migración, compatibilidad y pruebas. No renombres la clave para ocultar errores de migración.

## Datos remotos

Esta demo no tiene transporte HTTP ni API remota activa. Sus reglas y resultados pertenecen al estado local del dispositivo.

[Integración](INTEGRATION.md) · [Seguridad](../SECURITY.md)
