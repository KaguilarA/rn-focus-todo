# Estado y coordinación: tasks

Módulo de `rn-focus-todo` en `src/hooks/tasks`. Coordina estado React, efectos, acciones y reglas de servicios. storage gestiona hidratación y orden de escrituras.

## Archivos y módulos

- [use-tasks.ts](use-tasks.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                      | Declaraciones |
| ---------------------------- | ------------- |
| [use-tasks.ts](use-tasks.ts) | `useTasks`    |

## Mantenimiento

Limpiar efectos al desmontar y conservar los estados de carga y error. El hook no debe asumir que el almacenamiento funciona.

Volver a [hooks](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
