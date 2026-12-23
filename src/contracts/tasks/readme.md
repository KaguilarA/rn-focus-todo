# Contratos TypeScript: tasks

Módulo de `rn-focus-todo` en `src/contracts/tasks`. Define tipos de dominio y props; cada contrato nombrado ocupa su propio archivo. shared contiene el estado del límite lazy.

## Archivos y módulos

- [task-filter.ts](task-filter.ts)
- [task-list-props.ts](task-list-props.ts)
- [task.ts](task.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                  | Declaraciones   |
| ---------------------------------------- | --------------- |
| [task-filter.ts](task-filter.ts)         | `TaskFilter`    |
| [task-list-props.ts](task-list-props.ts) | `TaskListProps` |
| [task.ts](task.ts)                       | `Task`          |

## Mantenimiento

Usar import type y evitar lógica o valores de runtime dentro de los contratos.

Volver a [contracts](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
