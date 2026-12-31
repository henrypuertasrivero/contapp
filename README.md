# ChivoSoft · Sistema Contable Multi-Entidad

Aplicación de escritorio (Electron) para llevar contabilidad por partida doble de varias empresas. Cada empresa se identifica por su **RIF** y su información vive en archivos **Excel (.xlsx)**; no hay base de datos.

## Requisitos

- Node.js ≥ 20
- pnpm

## Uso

```bash
pnpm install
pnpm start        # desarrollo (electron-forge)
pnpm make         # instaladores (Squirrel/zip/deb/rpm)
```

## Funcionalidad

| Vista | Descripción |
|---|---|
| Totales y Resumen | KPIs (activos, pasivos, patrimonio, utilidad), ecuación contable A = P + PN y totales Debe/Haber |
| Asientos Contables | Registro de asientos con validación de partida doble (Debe = Haber), Libro Diario y Libro Mayor (por cuenta: fecha, concepto, debe, haber y saldo acumulado; filtro por cuenta) |
| Balance General | Activo/Pasivo/Patrimonio, corriente y no corriente |
| Estado de Resultados | Ingresos, costo de ventas, utilidad bruta, gastos operativos, utilidad neta |
| Balanza de Comprobación | Movimientos y saldos por cuenta con folio del mayor |
| Plan de Cuentas | Catálogo base (transporte y comercio), alta/baja de cuentas, restauración |

**Reportes PDF** (botón en el menú lateral): un único PDF A4 con los reportes elegidos — Libro Mayor, Libro Diario, Balance de Comprobación, Estado de Ganancias y Pérdidas y Balance General (en formato de hoja contable: cuentas, subtotal por grupo y total por sección).

Selector de entidad al iniciar: crear (RIF + razón social), cargar o eliminar empresas.

## Estructura

```
my-app/
├─ src/
│  ├─ index.js      Proceso principal: ventana, IPC, lectura/escritura de Excel
│  ├─ preload.js    Puente seguro (contextBridge) → window.electronAPI
│  ├─ index.html    Interfaz (sidebar, topbar, vistas, modal)
│  ├─ index.css     Sistema de diseño (ver docs/GUIA-CSS.md)
│  ├─ pdf-reports.js HTML imprimible de cada reporte (window.PdfReports)
│  └─ app.js        Lógica de la UI: clase AccountingApp
├─ data_empresas/   Datos: empresas.json + <RIF>_<fecha>.xlsx
├─ docs/            Documentación
└─ forge.config.js  Empaquetado
```

## Arquitectura

```
Renderer (app.js) ──electronAPI──► preload.js ──ipcMain.handle──► index.js ──► data_empresas/
```

`nodeIntegration` desactivado, `contextIsolation` activo y CSP restrictiva (`default-src 'self'`).

### Canales IPC

| Canal | Entrada | Salida |
|---|---|---|
| `get-companies` | — | Empresas + `hasExcel`, `latestExcel`, `excelCount` |
| `create-company` | `{ rif, name }` | Empresa creada (valida RIF/nombre y duplicados) |
| `delete-company` | `companyId` | `{ success }` (no borra los Excel) |
| `load-company-excel` | `company` | `{ exists, fileName, entries, accounts, … }` del Excel más reciente |
| `save-company-excel` | `{ company, entries, reportBG, reportER, reportComp, accounts }` | `{ success, fileName, filePath }` |
| `open-data-folder` | — | `{ success, error?, path }`; abre la carpeta de datos en el explorador |
| `export-pdf` | `{ html, defaultName }` | Convierte el HTML a PDF (`printToPDF`), pide dónde guardar → `{ success, filePath }` / `{ canceled }` |

## Modelo de datos

**`empresas.json`**: `[{ id, rif, name, createdAt }]` (`id` = RIF).

**Excel `<RIF>_<YYYY-MM-DD>.xlsx`** (se guarda en cada cambio; al cargar se toma el más reciente que contenga el RIF en el nombre):

| Hoja | Contenido |
|---|---|
| `Empresa` | RIF, nombre, archivo, fecha, total de asientos |
| `Asientos_Contables` | `Codigo_Asiento, Numero_Asiento, ID_Asiento, Fecha, Descripcion, Codigo_Cuenta, Nombre_Cuenta, Debe, Haber` (una fila por partida) |
| `Balance_General` | Saldos de cuentas de activo, pasivo y patrimonio |
| `Estado_Resultados` | Saldos de ingresos y gastos |
| `Balance_Comprobacion` | Balanza con folio, movimientos y saldos |
| `Libro_Mayor` | `Codigo_Cuenta, Cuenta, Fecha, Concepto, Debe, Haber, Saldo` (saldo acumulado) |
| `Plan_Cuentas` | `Codigo, Nombre_Cuenta, Tipo, Categoria` |

Tipos de cuenta: `ACTIVO`, `PASIVO`, `PATRIMONIO`, `INGRESO`, `GASTO`. Saldo neto: Debe − Haber para ACTIVO/GASTO; Haber − Debe para el resto.

## Reglas de negocio

- Un asiento requiere ≥ 2 partidas, código, descripción y Debe = Haber (tolerancia 0.005).
- No se puede eliminar una cuenta usada en asientos.
- Códigos de cuenta de 4 dígitos por clasificación: 11xx Activo Corriente, 12xx No Corriente, 21xx/22xx Pasivo, 3xxx Patrimonio, 41xx/42xx Ingresos (operacionales/no), 51xx Costos, 52xx Gastos de operación, 53xx Financieros. Las cuentas nuevas toman el siguiente correlativo de su rango; las antiguas `CTA-nnn` se migran al cargar.
- Utilidad neta = Ingresos − Costos de venta − Gastos operativos/financieros; se suma al patrimonio en el balance.

## Notas

- Carpeta de datos: en desarrollo, `data_empresas/` junto al código; en la app empaquetada, `%APPDATA%/<app>/data_empresas` (`app.getPath('userData')`), porque dentro del asar no se puede escribir. Los datos de desarrollo no se migran solos.
- Excel generados antes de esta versión no guardaban `Codigo_Cuenta`; al cargarlos se recupera por nombre de cuenta.
- Diseño y convenciones CSS: [docs/GUIA-CSS.md](docs/GUIA-CSS.md).
