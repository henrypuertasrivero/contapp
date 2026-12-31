# Estándar CSS — ContApp

Guía visual: **Stellar Admin** (tema claro: sidebar y topbar blancos, tarjetas con sombra suave, acento índigo).
Archivo único: [`src/index.css`](../src/index.css).

> Los valores exactos de Stellar no se pudieron extraer de la demo (solo se obtuvo la estructura); la paleta es una aproximación propia. Para cambiar la marca, editar solo los tokens de `:root`.

## Reglas

1. **Sin estilos inline** (`style="..."`). Lo bloquea la CSP de `index.html`. Para estilos dinámicos, alternar clases desde JS.
2. **Sin valores sueltos**: colores, espaciados, radios, sombras y tamaños de fuente salen de tokens (`var(--…)`).
3. **Nomenclatura BEM**: `bloque__elemento--modificador`, en minúsculas con guiones.
4. **Estados con prefijo `is-`**: `is-active`, `is-open`, `is-collapsed`, `is-selected`.
5. **Utilidades con prefijo `u-`**: una sola responsabilidad (`u-text-right`, `u-mb-4`, `u-w-50`).
6. **Texto de usuario → `escapeHtml()`** antes de insertarlo con `innerHTML`.
7. Orden de secciones en `index.css`: tokens → reset → layout → navegación → componentes → vistas → utilidades → responsive.

## Tokens

| Grupo | Tokens |
|---|---|
| Marca/semánticos | `--color-primary`, `-success`, `-danger`, `-warning`, `-info` (+ `-soft` para fondos translúcidos, `-hover` en primary) |
| Superficies | `--bg-body`, `--bg-surface`, `--bg-subtle`, `--border-color`, `--border-strong` |
| Texto | `--text-strong`, `--text-body`, `--text-muted` |
| Tipografía | `--font-family`, `--font-mono`, `--fs-xs…xl`, `--fw-regular…bold` |
| Espaciado | `--space-1…6` (0.25 → 2rem) |
| Forma | `--radius-sm/md/lg/pill`, `--shadow-sm/md/lg` |
| Layout | `--sidebar-width`, `--sidebar-width-collapsed`, `--titlebar-height`, `--topbar-height`, `--transition` |

## Modo oscuro

- Se activa con `<html data-theme="dark">`; el bloque `:root[data-theme='dark']` solo redefine tokens, así que los componentes no llevan reglas por tema.
- Botón en la topbar (`#btn-toggle-theme`); la preferencia se guarda en `localStorage` (`contapp-theme`) y, sin preferencia, se usa la del sistema.
- Regla: no usar colores literales en componentes; si un componente necesita un color nuevo, crear token y definirlo en ambos temas.

## Componentes

| Bloque | Elementos / modificadores |
|---|---|
| `.titlebar` | `__brand`, `__title`, `__controls`, `__btn` (`--close`); barra superior arrastrable de ventana con botones minimizar/maximizar/cerrar |
| `.sidebar` | `__header`, `__brand`, `__toggle`, `__company(-label/-name)`, `__nav`, `__footer`; estado `.is-collapsed` |
| `.nav-item` | `__text`; estado `.is-active` |
| `.topbar` | `__title`, `__subtitle`, `__actions` |
| `.card` | `__header`, `__title`, `__subtitle`; `--flat` |
| `.stat` | `__label`, `__value`; `--primary/success/warning/info` (color del borde izquierdo vía `--stat-color`) |
| `.btn` | `--primary`, `--secondary`, `--danger`, `--sm`, `--block` |
| `.badge` | `--success`, `--danger`, `--warning`, `--info` |
| `.form-grid` | `--entry`, `--company`, `--account` |
| `.form-group`, `.form-label`, `.form-control` | `.form-control--upper` |
| `.table` | `--entry`, `--grid`; `.table__foot(--note/--total)`; contenedor `.table-wrap` |
| `.report` | `__header`, `__group-title`, `__row` (`--subtotal`, `--highlight`, `--total`, `--action`); `.report--narrow`; rejilla `.report-grid` |
| `.modal` | `__dialog`, `__header`, `__body`, `__section`; estado `.is-open` |
| `.company-item` | `__name`, `__meta`, `__actions`; estado `.is-selected` |
| `.entry` | `__header`, `__actions` |
| `.check-list` / `.check` | Casillas de selección (modal de reportes PDF) |
| `.modal__dialog--sm`, `.modal__actions` | Modal compacto y su barra de acciones |
| `.ledger` | `__header` (Libro Mayor; usa `.table` dentro de `.table-wrap`) |
| `.balance-bar` | `__totals` |
| `.toolbar` | `__search` |
| `.empty-state`, `.icon`, `.sprite` | — |

## Iconos

Sprite SVG (estilo Feather) al inicio de `index.html`. Uso:

```html
<svg class="icon"><use href="#i-home" /></svg>
```

Para añadir uno: nuevo `<symbol id="i-nombre" viewBox="0 0 24 24">` con trazos (sin `fill`/`stroke`; los pone `.icon`).

## Añadir una vista nueva

1. `<section id="view-x" class="view" data-title="Título">` dentro de `<main class="content">`.
2. Botón `<button class="nav-item" data-view="view-x">` en `.sidebar__nav`.
3. Componer con `card`, `stat`, `report`, `table`; sin CSS nuevo si es posible.
4. Si hace falta CSS nuevo: bloque propio en la sección *Componentes* o *Vistas*, usando solo tokens.
