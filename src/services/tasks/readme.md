# Reglas y adaptadores: tasks

Módulo de `rn-focus-todo` en `src/services/tasks`. Los servicios de la funcionalidad contienen validación, reglas y transformaciones. storage es la frontera explícita con AsyncStorage.

## Archivos y módulos

- [task.service.ts](task.service.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                            | Declaraciones                                        |
| ---------------------------------- | ---------------------------------------------------- |
| [task.service.ts](task.service.ts) | `isTasks`, `filterTasks`, `toggleTask`, `removeTask` |

## Mantenimiento

Mantener las reglas puras; no importar React ni controles visuales. Concentrar I/O de almacenamiento en su adaptador.

Volver a [services](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
