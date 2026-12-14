# PLAN · Rediseño "Mezcla A + C" en cian

Fuente del diseño: canvas "Atención Ciudadana Zapopan · Propuestas de diseño", página **Mezcla A + C**
(https://claude.ai/artifact/E4wbj5hD1B6FTH3Zs4C8mM). Rama: `feat/redesign-cyan`.

## Reglas para todos los pasos

- Usa la skill `ponytail` (lo mínimo que funcione). No agregues dependencias nuevas.
- No cambies lógica de datos que no se pida. No toques `src/components/ui/*` salvo que el paso lo diga.
- Textos de la UI en español de México.
- **Paleta Uzu** (no uses otros colores):
  cian `#00c4ed`, cian oscuro `#007ced`, cian claro `#adecf9`, tinte cian `#e8f9fd`,
  lima `#caf04d`, lima claro `#daf583`, morado `#572ae7`, lila `#bcaaf6`, rosa claro `#feaeeb`,
  amarillo `#fef791`, tinta `#1d1d1b`, gris `#5e5e5c`, línea `#e4e4e2`, fondo `#f5f5f3`, gris barra `#d9d9d7`, negro, blanco.
- **Estados**: pendiente `#fef791` · en proceso `#adecf9` · resuelto `#daf583` · dirección `#bcaaf6`.
  **Prioridad**: alta `#feaeeb` · media `#fef791` · baja `#e4e4e2`. Texto de pastillas siempre negro.
- Formas: tarjetas blancas `rounded-[32px]` sobre fondo `#f5f5f3`; botones y pastillas `rounded-full`.
- **Verificación común (VC)**: `pnpm exec tsc --noEmit 2>&1 | grep -v __tests__ | grep -c "error TS"` debe imprimir `0`
  (hay 3 errores previos solo en `__tests__`, se ignoran) y `pnpm exec eslint <archivos del paso>` sin errores.

## Pasos

### 1. Tokens y fuentes
- **Goal**: la app usa la paleta Uzu y las fuentes Montserrat (títulos/números) y Raleway (texto).
- **Files**: `src/app/globals.css`, `src/app/layout.tsx`
- **Instructions**:
  - `layout.tsx`: reemplaza Roboto por `Montserrat` (variable `--font-display`, weights 500–900) y `Raleway`
    (variable `--font-text`, weights 400–700) de `next/font/google`. `<html lang="es">`, body con ambas variables y `font-sans antialiased bg-[#f5f5f3] text-[#1d1d1b]`.
  - `globals.css` en `@theme inline`: `--font-sans: var(--font-text)`, `--font-display: var(--font-display)`,
    y colores `--color-uzu-cian:#00c4ed; --color-uzu-cian-o:#007ced; --color-uzu-cian-c:#adecf9; --color-uzu-tinte:#e8f9fd; --color-uzu-lima:#caf04d; --color-uzu-lima-c:#daf583; --color-uzu-morado:#572ae7; --color-uzu-lila:#bcaaf6; --color-uzu-rosa-c:#feaeeb; --color-uzu-amarillo:#fef791; --color-uzu-tinta:#1d1d1b; --color-uzu-gris:#5e5e5c; --color-uzu-linea:#e4e4e2; --color-uzu-fondo:#f5f5f3;`
  - En `:root`: `--primary:#00c4ed; --primary-foreground:#000; --ring:#00c4ed; --background:#f5f5f3; --foreground:#1d1d1b; --card:#fff; --muted:#f5f5f3; --muted-foreground:#5e5e5c; --border:#e4e4e2; --input:#e4e4e2; --accent:#e8f9fd; --accent-foreground:#1d1d1b; --radius:1rem; --chart-1:#00c4ed; --chart-2:#572ae7; --chart-3:#007ced; --chart-4:#caf04d; --chart-5:#bcaaf6;`
  - Agrega en `@layer utilities`: `.font-num{font-family:var(--font-display);font-variant-numeric:lining-nums tabular-nums}`
    y `.lbl{font-family:var(--font-display);font-weight:700;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#5e5e5c}`.
- **Verify**: VC sobre `src/app/layout.tsx`; `grep -c "uzu-cian" src/app/globals.css` ≥ 1; **`pnpm build` termina sin error** (agregado tras fallar el build).
- **Nota (actualizado)**: también `src/app/sign-in/layout.tsx` debe dejar de renderizar `<html>/<body>`/fuente Roboto (solo `metadata` y `return children`), igual que los layouts del paso 2.
- **Start rung**: 1

### 2. Shell con navegación superior
- **Goal**: todas las páginas privadas usan una barra superior blanca en lugar del sidebar.
- **Files**: crear `src/components/app-topbar.tsx`, `src/components/app-shell.tsx`; cambiar `src/app/bitacora/layout.tsx`,
  `src/app/respuestas/layout.tsx`, `src/app/insumos/layout.tsx`, `src/app/page.tsx` (solo el wrapper).
- **Instructions**:
  - `AppTopbar` (client): `<header>` blanco, `px-8 py-3.5 flex flex-wrap items-center gap-4`. Izquierda: círculo `size-9 rounded-full bg-uzu-cian`
    + "Atención Ciudadana" (`font-display font-extrabold`) y debajo "Gobierno de Zapopan" (`text-xs text-uzu-gris`).
    Nav con `<Link>`s: Resumen `/`, Mi bandeja `/mi-bandeja`, Bitácora `/bitacora`, Respuestas `/respuestas`, Insumos `/insumos`.
    Cada link `min-h-11 px-4 rounded-full font-display font-bold text-sm`; activo (por `usePathname`, `/` exacto, los demás `startsWith`) = `bg-uzu-tinta text-white`.
    Derecha: avatar circular `bg-uzu-cian-c` con la inicial del usuario y un `DropdownMenu` con nombre, correo y "Cerrar sesión".
    Copia la carga de usuario y el logout de `src/components/nav-user.tsx` (sin `useSidebar`).
  - `AppShell({children})`: `<div className="min-h-svh bg-uzu-fondo"><AppTopbar/>{children}</div>`.
  - Los 3 layouts: quítales `<html>`, `<body>`, fuentes, `SidebarProvider`, `AppSidebar`, `SidebarInset`, header y separator.
    Deben devolver `<AppShell><div className="mx-auto max-w-[1400px] px-8 py-7">{children}</div></AppShell>` y conservar `<Toaster />` donde estaba. Conserva `metadata`.
  - `src/app/page.tsx`: cambia solo el wrapper `SidebarProvider/AppSidebar/SidebarInset/header` por `<AppShell>…</AppShell>`; el contenido interno queda igual (el paso 5 lo rehace).
  - No borres `app-sidebar.tsx` ni `nav-*.tsx`.
- **Verify**: VC sobre los 6 archivos; `grep -rl "SidebarProvider" src/app` no imprime nada.
- **Start rung**: 3

### 3. Pastillas de estado y prioridad
- **Goal**: estado y prioridad se ven como pastillas con fondo de la paleta y texto negro.
- **Files**: `src/hooks/dataBitacoraColumns.ts` (solo `color` de `status` y `priority`), `src/components/bitacora/cells/status.tsx`, `src/components/bitacora/cells/priority.tsx`
- **Instructions**: pon los colores de estado/prioridad de "Reglas". En ambas celdas cambia el `Badge` a
  `style={{ backgroundColor: color ?? "#f5f5f3", color: "#000" }}` y className `w-full capitalize rounded-full border-none font-display font-bold text-xs`. Quita `shadow-xl bg-current/10`.
- **Verify**: VC sobre los 3 archivos; `grep -c "#adecf9" src/hooks/dataBitacoraColumns.ts` ≥ 1.
- **Start rung**: 1

### 4. Datos nuevos del Resumen
- **Goal**: funciones para "Atención requerida", antigüedad de abiertos, entrada/salida diaria y bandeja del usuario.
- **Files**: crear `src/lib/dashboard/resumen.ts`
- **Instructions**: usa `createClient` de `@/utils/supabase/client`, tabla `bitacora`, siempre `.eq("available", true)`.
  Ids: status pendiente 0, en_proceso 1, resuelto 2, dirección 3; priority alta 2. Exporta:
  - `type CaseRow = { id: string; description: string | null; colonia: string | null; folio: string | null; created_at: string; updated_at: string; area: string | null; status: string | null; priority: string | null; network: string | null; account: string | null }`.
    Selección: `id, description, colonia, folio, created_at, updated_at, area_id(name), status_id(name), priority_id(name), social_network_id(name), account_id(name)`; mapea los `*(name)` a strings.
  - `getAttentionRequired(): Promise<{ rows: CaseRow[]; total: number }>`: `priority_id = 2`, `status_id in (0,1,3)`, `updated_at < now − 48 h`, orden `updated_at` asc, `limit 5`, `count: "exact"`.
  - `getHighPriorityOpenCount(): Promise<number>`: `priority_id = 2`, `status_id in (0,1,3)`, `head: true, count: "exact"`.
  - `getOpenAging(): Promise<{ lt1: number; d1to3: number; d4to7: number; gt7: number }>`: selecciona `created_at` de `status_id in (0,1,3)` y agrupa por días desde `created_at` (<1, 1–3, 4–7, >7).
  - `getDailyInOut(from: Date, to: Date): Promise<{ day: string; recibidos: number; resueltos: number }[]>`: recibidos = filas con `created_at` en rango por día; resueltos = `status_id = 2` con `updated_at` en rango por día (aproximación: no hay historial de estados). Un elemento por día del rango, `day` = `"YYYY-MM-DD"` en America/Mexico_City.
  - `getMyOpenCases(): Promise<CaseRow[]>`: del usuario actual (`user_id = auth user id`), `status_id in (0,1,3)`, orden `updated_at` asc.
  - `getMyResolvedToday(): Promise<number>`: del usuario, `status_id = 2`, `updated_at` ≥ inicio del día en America/Mexico_City.
  - Si `error`, `throw error`.
- **Verify**: VC sobre el archivo; `grep -c "export const get\|export async function get" src/lib/dashboard/resumen.ts` ≥ 6.
- **Start rung**: 3

### 5. Componentes visuales del Resumen
- **Goal**: piezas reutilizables con el estilo del diseño.
- **Files**: crear en `src/components/resumen/`: `KpiCard.tsx`, `RankedBars.tsx`, `StatusBar.tsx`, `AgingBars.tsx`, `SectionCard.tsx`
- **Instructions** (sin "use client" salvo que haga falta; sin datos, solo props):
  - `SectionCard({ title, subtitle?, action?, children, className? })`: `bg-white rounded-[32px] p-7`, `h2` `font-display font-semibold text-2xl`, subtítulo `text-sm text-uzu-gris mb-4`, `action` (ReactNode) alineado a la derecha del título.
  - `KpiCard({ label, value, note?, tone?: "default" | "dark" | "tint" })`: `rounded-[32px] p-5.5`; default blanco, dark `bg-black text-white` (label en `text-uzu-cian-c`), tint `bg-uzu-cian-c`. Label con clase `lbl`, valor `font-num font-extrabold text-[44px] leading-none my-2`, `note` ReactNode.
  - `RankedBars({ items: { name: string; value: number }[]; max?: number; color?: string; showPercent?: boolean })`: filas `grid grid-cols-[180px_1fr_90px] gap-3 items-center text-sm`; pista `h-3 rounded-full bg-uzu-fondo` y barra `rounded-full` color por defecto `#00c4ed`, ancho `value/max*100%`; número `font-num font-bold` y si `showPercent`, `· NN%` del total. Ordena desc. Si hay más de 6 items, junta el resto en "Otras N" con barra `#d9d9d7`.
  - `StatusBar({ counts: { resuelto: number; en_proceso: number; pendiente: number; direccion: number } })`: barra `flex gap-0.5 h-11 rounded-2xl overflow-hidden` con segmentos en ese orden y colores de estado, etiqueta `NN%` dentro solo si el segmento ≥ 8%; debajo pastillas `rounded-full px-2.5 py-1 font-display font-bold text-xs` "✓ Resuelto N", "↻ En proceso N", "! Pendiente N", "→ Dirección N".
  - `AgingBars({ lt1, d1to3, d4to7, gt7 })`: 4 filas `grid grid-cols-[110px_1fr_40px]` "Menos de 1 día", "1 a 3 días", "4 a 7 días", "Más de 7 días"; colores `#adecf9`, `#00c4ed`, `#007ced`, `#1d1d1b`.
- **Verify**: VC sobre los 5 archivos.
- **Start rung**: 2

### 6. Página Resumen
- **Goal**: `/` muestra el Resumen del diseño con datos reales.
- **Files**: `src/app/page.tsx`, crear `src/components/resumen/HeroSummary.tsx`, `src/components/resumen/AttentionTable.tsx`, `src/components/resumen/InOutChart.tsx`
- **Depends on**: 2, 4, 5
- **Instructions**:
  - Un solo rango de fechas (`useDateRange`, default últimos 7 días) en una barra blanca `rounded-full` debajo del hero con `CalendarSearch`; se usa para todo lo que depende de fechas.
  - `HeroSummary` (client): sección `bg-uzu-cian px-8 pt-11 pb-16` con contenido `max-w-[1200px] mx-auto`; pastilla negra con fecha de hoy en español;
    `h1 font-display font-bold text-5xl` "Hoy entraron **{today}** reportes, {abs(delta)}% {más|menos} que ayer." + pastilla negra "{alta} urgentes siguen abiertos" (de `getReportsToday` y `getHighPriorityOpenCount`);
    botones: negro "Ver casos urgentes →" (`/bitacora?priority=alta` si no existe ese filtro, usa `/bitacora`), blanco "Mi bandeja" (`/mi-bandeja`).
  - Debajo, contenedor `max-w-[1200px] mx-auto -mt-7 px-8 pb-16 flex flex-col gap-4.5`:
    1. Fila de `KpiCard`s (`grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5`): Recibidos (suma de `getGlobalReports`), Abiertos ahora (pendiente+en_proceso+dirección), Alta prioridad (tone dark), Resueltos (tone tint).
    2. Grid 2 columnas (`minmax(440px,1fr)`): `AttentionTable` (SectionCard con borde `ring-2 ring-uzu-cian`, tabla Caso/Dependencia/Sin mover con días en pastilla `bg-uzu-rosa-c`, link "Ver todos" a `/bitacora`) y `InOutChart` (recharts `LineChart` de `getDailyInOut`, recibidos `#007ced` y resueltos `#572ae7`, `strokeWidth` 2.5, sin puntos salvo el máximo, grid horizontal `#e4e4e2`, nota "Resueltos se aproxima con la última actualización").
    3. SectionCard "¿Quién tiene más pendiente?" con `RankedBars` de `getDashboardReportesPorDependencias` (`name`, `Number(n_reports)`).
    4. Grid 2 columnas: SectionCard "Estado de lo recibido" con `StatusBar` (de `getGlobalReports`) + `AgingBars` (de `getOpenAging`); SectionCard "Temas" con `RankedBars showPercent` de `getDashboardCategory`.
    5. Grid 2 columnas: SectionCard "Reportes externos" con `RankedBars` de `getDashboardAreaEstatal`; tarjeta negra "Tu semana" con conteos de `getUserReports` y botón cian "Ir a mi bandeja →".
  - Reutiliza `useDashboardData` y `useTriggerRealtimeDB` existentes. Quita del page los `GlobalStadistics`, `UserStadistics`, `TodaySummaryCard`, `DashboardSection` (no borres los archivos).
  - Estados de carga con `Skeleton`, errores con texto "No se pudieron cargar los datos. Recarga la página."
- **Verify**: VC sobre los archivos; `grep -c "RankedBars" src/app/page.tsx` ≥ 2.
- **Start rung**: 3

### 7. Página Mi bandeja
- **Goal**: `/mi-bandeja` muestra los casos abiertos del usuario en columnas por estado.
- **Files**: crear `src/app/mi-bandeja/layout.tsx` (igual al de bitácora del paso 2, title "Mi bandeja | Atención Ciudadana"), `src/app/mi-bandeja/page.tsx`
- **Depends on**: 2, 4
- **Instructions**: client page. Encabezado cian (`bg-uzu-cian rounded-[32px] p-8`) con "Tienes **N casos** con más de 48 h." (N = casos con `updated_at` > 48 h) y tarjetas blanca "abiertos tuyos" y lima `bg-uzu-lima-c` "resueltos hoy" (`getMyResolvedToday`).
  Debajo 3 columnas (`flex flex-wrap gap-3.5`, cada una `flex-[1_1_250px] bg-white rounded-[32px] p-4`) Pendiente / En proceso / Dirección con pastilla del color de estado y conteo.
  Cada caso: tarjeta `bg-uzu-fondo rounded-[20px] p-3.5`: pastilla "▲ Alta" si prioridad alta, descripción (2 líneas máx, `line-clamp-2`, fallback "Sin descripción"), `folio · área`, y edad desde `updated_at` ("5 h", "3 d") en pastilla `bg-uzu-rosa-c` si > 48 h. Toda la tarjeta es `<Link href={"/bitacora?id=" + id}>`.
  Vacío: texto "No tienes casos abiertos." centrado en gris.
- **Verify**: VC sobre los 2 archivos.
- **Start rung**: 3

### 8. Encabezados de Bitácora, Respuestas e Insumos
- **Goal**: las tres páginas tienen el encabezado y contenedores del diseño.
- **Files**: `src/app/insumos/page.tsx`, `src/components/responses/responses-section.tsx`, `src/components/responses/responses-search-bar.tsx`, `src/components/insumos/input.search.grid.tsx`, `src/components/bitacora/table.tsx` (solo el JSX del encabezado/contenedor)
- **Nota (actualizado tras rung 2)**: el título "Respuestas" y su buscador viven en `responses-search-bar.tsx`; el buscador de Insumos en `input.search.grid.tsx`. En `table.tsx` el `Card` tiene `h-[calc(98vh-64px)]`: ahora va debajo del encabezado, cámbialo a `h-[calc(100svh-240px)]` para que no haga scroll la página.
- **Instructions**: título `h1 font-display font-bold text-[44px] leading-tight tracking-tight` + subtítulo `text-uzu-gris`
  ("Bitácora" / "Registros de redes, canalizados y con seguimiento."; "Respuestas" / "Plantillas en dos tonos, listas para copiar."; "Insumos" / "Fotos, videos y documentos para responder con evidencia.").
  Envuelve la tabla/grids en `bg-white rounded-[32px] p-5`. Inputs de búsqueda `rounded-full bg-white`. No cambies lógica ni props.
- **Verify**: VC sobre los 3 archivos.
- **Start rung**: 2

### 9. Inicio de sesión
- **Goal**: `/sign-in` con el panel cian y el formulario en tarjeta blanca.
- **Files**: `src/app/sign-in/page.tsx`
- **Instructions**: `min-h-svh bg-uzu-fondo p-5 flex flex-wrap gap-5`. Izquierda `flex-[1_1_520px] bg-uzu-cian rounded-[40px] p-13 flex flex-col justify-between`: marca (círculo negro + "Atención Ciudadana"/"Gobierno de Zapopan"), `h1 font-display font-bold text-6xl` "Cada reporte, <span pastilla negra texto blanco>a tiempo</span> y con seguimiento.", párrafo, y "Desarrollado por Uzu Digital". Derecha `flex-[1_1_420px] bg-white rounded-[40px] p-13 grid place-items-center` con `<LoginForm />` dentro de `max-w-[400px] w-full`. Quita la imagen y el icono `Cat`.
- **Verify**: VC sobre el archivo.
- **Start rung**: 1

### 10. Columna "Sin mover" sin salto de línea
- **Goal**: en "Atención requerida" la pastilla de días ("4 d") nunca parte el número y la "d" en dos líneas.
- **Files**: `src/components/resumen/AttentionTable.tsx`
- **Instructions**: al `<th>` "Sin mover" agrega `w-24 whitespace-nowrap`; al `<td>` de esa columna `w-24 whitespace-nowrap`; a la `<span>` de días agrega `inline-block whitespace-nowrap`. La columna "Caso" conserva `line-clamp-1`. No cambies nada más.
- **Verify**: VC sobre el archivo; `grep -c "whitespace-nowrap" src/components/resumen/AttentionTable.tsx` ≥ 3.
- **Start rung**: 1

### 11. Botón de descarga en las 3 gráficas
- **Goal**: "Temas" (Solicitudes recibidas), "¿Quién tiene más pendiente?" (Reportes por dependencias) y "Reportes externos" tienen el botón para descargar la gráfica desde el backend.
- **Files**: `src/app/page.tsx`, `src/components/dashboard/download-chart-btn.tsx`
- **Instructions**:
  - Reutiliza `DownloadChartBtn` (ya llama al backend con `handleFetchPng(data, title, dateFrom, dateTo, formato)`). Pásalo como prop `action` de cada `SectionCard`:
    deps → `title="Reportes por dependencias"`, category → `title="Solicitudes recibidas"`, estatal → `title="Reportes externos"` (son los títulos que el backend ya recibía antes del rediseño). `data` = el `data` de cada `useDashboardData`; `dateFrom`/`dateTo` = `formatDateUI(dateRange?.from)` y `formatDateUI(dateRange?.to)` de `@/lib/formatters/date`, como hacía la versión anterior del dashboard.
  - No muestres el botón mientras `loading` o `error`, ni si no hay datos.
  - En `download-chart-btn.tsx` usa `<DropdownMenuTrigger asChild>` (hoy hay un `<button>` dentro de otro) y dale al `Button` la clase `rounded-full font-display font-bold` y `size="sm"`. No cambies la lógica de descarga.
- **Verify**: VC sobre los 2 archivos; `grep -c "DownloadChartBtn" src/app/page.tsx` ≥ 4 (import + 3 usos); `pnpm build` termina sin error.
- **Start rung**: 2
- **Depends on**: ninguno (archivos distintos al paso 10)

### 12. Marco de página único (vuelta 3, impeccable layout)
- **Goal**: todas las páginas, la barra superior y el hero comparten el mismo borde izquierdo y ancho; en móvil la barra y el hero no se rompen.
- **Files**: `src/app/globals.css`, `src/components/app-topbar.tsx`, `src/components/resumen/HeroSummary.tsx`, `src/app/page.tsx`, `src/app/bitacora/layout.tsx`, `src/app/respuestas/layout.tsx`, `src/app/insumos/layout.tsx`, `src/app/mi-bandeja/layout.tsx`
- **Instructions**:
  - En `globals.css` agrega al final: `@utility page-frame { width: 100%; max-width: 1280px; margin-inline: auto; padding-inline: 1.25rem; @media (width >= 48rem) { padding-inline: 2rem; } }`.
  - Los 4 layouts: cambia `mx-auto max-w-[1400px] px-8 py-7` por `page-frame py-8`.
  - `page.tsx` (Resumen): el contenedor `max-w-[1200px] mx-auto -mt-7 px-8 pb-16 ...` pasa a `page-frame -mt-7 pb-16 ...` (conserva el resto de clases). El gap entre bloques de ese contenedor: `gap-5`.
  - `HeroSummary.tsx`: `<section>` queda `bg-uzu-cian pt-10 pb-16` (sin px) y su div interior usa `page-frame` en lugar de `max-w-[1200px] mx-auto`. La pastilla de fecha: quita `capitalize`, agrega `inline-block first-letter:uppercase` (así queda "Viernes, 11 de diciembre"). El h1: `text-[34px] leading-[1.05] md:text-5xl` (revisa cuál tiene hoy y reemplaza solo el tamaño). Los dos enlaces: agrega `whitespace-nowrap`; su contenedor `flex flex-wrap gap-3`.
  - `app-topbar.tsx`: el `<header>` queda `bg-white` (sin px/py/flex) y dentro un `<div className="page-frame flex items-center gap-4 py-3">` con lo que hoy tiene. El círculo `size-9 rounded-full bg-uzu-cian` lleva centrado el ícono `MessagesSquare` de lucide-react (`size-4.5 text-black`) para que no se vea vacío. El `<nav>`: en móvil va en su propia fila con scroll horizontal: `order-last w-full overflow-x-auto flex gap-1 md:order-none md:w-auto md:mx-auto` y cada enlace `shrink-0`. El avatar/menú de usuario lleva `ml-auto md:ml-0`.
- **Verify**: VC sobre los 8 archivos; `grep -rc "page-frame" src/app src/components | grep -v ":0" | wc -l` ≥ 7; `pnpm build` sin error.
- **Start rung**: 3

### 13. Ritmo de las tarjetas del Resumen y de Mi bandeja
- **Goal**: el título de cada tarjeta respira respecto al contenido, la tabla "Requieren atención" no parte filas y la gráfica tiene leyenda y fechas legibles.
- **Files**: `src/components/resumen/SectionCard.tsx`, `src/components/resumen/AttentionTable.tsx`, `src/components/resumen/InOutChart.tsx`, `src/app/mi-bandeja/page.tsx`
- **Instructions**:
  - `SectionCard`: `<section className={\`bg-white rounded-[32px] p-6 md:p-7 ${className}\`}>`; encabezado `<div className="mb-5 flex items-start justify-between gap-4"><div><h2 className="font-display font-semibold text-xl md:text-2xl">{title}</h2>{subtitle && <p className="mt-1 text-sm text-uzu-gris">{subtitle}</p>}</div>{action}</div>`. Ya no hay `<p>` de subtítulo fuera del encabezado.
  - `AttentionTable`: la `<table>` con `table-fixed w-full`; `<th>` Dependencia `w-[38%]`; las celdas Caso y Dependencia con `truncate` (y `title` con el texto completo), el `Link` de Caso sin `line-clamp-1` y con `block truncate hover:underline`. Filas `h-11`. Si hay subtítulo, ya lo maneja SectionCard: no dupliques márgenes.
  - `InOutChart`: `XAxis tickFormatter` → fecha corta en español: `format(parseISO(d), "d MMM", { locale: es })` de `date-fns` y `date-fns/locale` (queda "4 dic"); `tick={{ fontSize: 12, fill: "#5e5e5c" }}` en X y Y; Y con `allowDecimals={false} width={32}`. Arriba de la gráfica (dentro del componente, antes del `ResponsiveContainer`) una leyenda: `<div className="mb-3 flex gap-4 text-xs font-semibold"><span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-full bg-[#007ced]" />Recibidos</span><span ...bg-[#572ae7]...>Resueltos</span></div>`.
  - `mi-bandeja/page.tsx`: en la línea de metadatos de cada tarjeta, si no hay colonia no muestres el "·" inicial (une las partes presentes con " · ").
- **Verify**: VC sobre los 4 archivos; `grep -c "table-fixed" src/components/resumen/AttentionTable.tsx` = 1; `grep -c "locale" src/components/resumen/InOutChart.tsx` ≥ 1.
- **Start rung**: 2

### 14. Respuestas e Insumos
- **Goal**: Respuestas usa el mismo encabezado alineado a la izquierda que las demás páginas y sus tarjetas de dependencia son más ligeras; Insumos queda en español y sin imágenes rotas.
- **Files**: `src/components/responses/responses-section.tsx`, `src/components/responses/responses-search-bar.tsx`, el componente que pinta la cuadrícula de tarjetas de dependencia de Respuestas ("Infraestructura de comercio", "Servicios municipales"…; búscalo en `src/components/responses/`), `src/app/insumos/page.tsx`, `src/components/insumos/image.card.tsx`
- **Instructions**:
  - Respuestas: quita el contenedor centrado `max-w-xl w-full mx-auto` y el `px-4` exterior; encabezado alineado a la izquierda como Insumos: h1 `font-display font-extrabold text-4xl md:text-5xl`, subtítulo `mt-1 text-uzu-gris`, buscador `mt-5 max-w-xl`, y la ayuda de ⌘J en `mt-2 text-sm text-uzu-gris`. Vuelve a poner la ayuda "Separa con comas para múltiples búsquedas (ej: obras, alumbrado)" en `text-xs text-uzu-gris` bajo el buscador. Separación entre encabezado y cuadrícula: `mb-6`.
  - Tarjetas de dependencia: sin borde ni sombra, `bg-uzu-fondo rounded-[20px] px-5 py-4 font-semibold transition-colors hover:bg-uzu-cian-c`; la cuadrícula `gap-3`. No cambies su lógica ni su onClick.
  - Insumos (`page.tsx`): "Filter:" → "Filtrar:".
  - `image.card.tsx`: si la imagen falla al cargar (`onError`), muestra en su lugar un recuadro `aspect-[3/4] rounded-[20px] bg-uzu-fondo grid place-items-center text-sm text-uzu-gris` con el texto "Vista previa no disponible" (usa un `useState`). No cambies nada más del componente.
- **Verify**: VC sobre los archivos tocados; `grep -c "Filtrar" src/app/insumos/page.tsx` = 1; `grep -rc "Separa con comas" src/components/responses/responses-search-bar.tsx` = 1.
- **Start rung**: 3

### 15. Bitácora: un solo marco y pastillas planas
- **Goal**: la tabla de Bitácora no tiene doble marco y las pastillas de las celdas son planas como las de estado.
- **Files**: `src/components/bitacora/table.tsx`, `src/components/bitacora/cells/{account,area,category,channel,date,link,obervations,username,userUpdated,value}.tsx`
- **Instructions**:
  - `table.tsx`: el contenedor blanco `bg-white rounded-[32px] p-5` envuelve un `Card` con borde y sombra; quítale al `Card` el borde y la sombra (`border-0 shadow-none py-0 bg-transparent`) para que solo quede un marco. Encabezado h1 y subtítulo: mismos estilos que Insumos (`font-display font-extrabold text-4xl md:text-5xl`, subtítulo `mt-1 text-uzu-gris`, `mb-6` antes del contenedor).
  - En cada archivo de celdas: elimina las clases `shadow*` de las pastillas (solo esas clases; no cambies colores ni lógica).
- **Nota (tras rung 2)**: el lint de las celdas ya fallaba antes de este paso: `prefer-const` (account, area, category, channel, priority/status ya resueltos), `react/jsx-key` (username, value; son los errores "unique key" de la consola) y `splitedText` sin usar (obervations). Corrígelos: `let`→`const`, agrega `key` estable a los elementos del map, borra la variable sin usar. Además unifica el h1 de `src/app/insumos/page.tsx` a `font-display font-extrabold text-4xl md:text-5xl` (como Bitácora y Respuestas).
- **Verify**: VC sobre los archivos tocados (eslint sin errores); `grep -l "shadow" src/components/bitacora/cells/*.tsx | wc -l` = 0.
- **Start rung**: 2

### 16. Ajustes finales tras revisar en el navegador
- **Goal**: Insumos queda en el mismo borde que las demás páginas y la celda de texto de Bitácora deja de marcar el error de `key`.
- **Files**: `src/app/insumos/page.tsx`, `src/components/bitacora/cells/plainText.tsx`
- **Instructions**:
  - `insumos/page.tsx`: en las dos `<section className="max-w-300 mx-auto">` borra `max-w-300 mx-auto` (el ancho ya lo da `page-frame` del layout). Si la clase queda vacía, borra el atributo `className`.
  - `plainText.tsx`: en el `parts.map`, la rama que hoy devuelve `urlify(e)` sin envoltura debe devolver `<span key={i}>{urlify(e)}</span>`.
- **Verify**: VC sobre los 2 archivos; `grep -c "max-w-300" src/app/insumos/page.tsx` = 0.
- **Start rung**: 1

### 17. Resumen sin desbordarse en móvil
- **Goal**: en 375 px de ancho la página no tiene scroll horizontal.
- **Files**: `src/components/resumen/SectionCard.tsx`, `src/components/resumen/AttentionTable.tsx`
- **Instructions**:
  - `SectionCard`: agrega `min-w-0` a las clases del `<section>` (los hijos de grid no se encogen sin esto; hoy "Requieren atención" mide 440 px en un teléfono de 375).
  - `AttentionTable`: la columna Dependencia (su `<th>` y su `<td>`) lleva `hidden sm:table-cell` para que en teléfono queden solo Caso y Sin mover.
- **Nota (tras rung 1, revisado en el navegador)**: seguía midiendo 460 px. La causa real es `src/app/page.tsx`: las cuadrículas usan `grid-cols-[repeat(auto-fit,minmax(440px,1fr))]`; cámbialas a `minmax(min(440px,100%),1fr)` (todas las que tengan un mínimo fijo). Además, en `src/app/mi-bandeja/page.tsx` el titular del bloque cian es demasiado grande en teléfono: déjalo `text-3xl md:text-4xl` (o el tamaño de escritorio actual a partir de `md:`).
- **Verify**: VC sobre los archivos tocados; `grep -c "minmax(min(" src/app/page.tsx` ≥ 1; en el navegador a 375 px `document.documentElement.scrollWidth` = 375.
- **Start rung**: 1

### 18. Insumos en móvil
- **Goal**: en 375 px Insumos no tiene scroll horizontal y las tarjetas de archivo se ven completas.
- **Files**: `src/app/insumos/page.tsx`, `src/components/insumos/grid.insumos.tsx`
- **Instructions**:
  - `insumos/page.tsx` línea ~28: `<div className="flex justify-between">` → `flex flex-wrap items-start justify-between gap-4`; línea ~37 `<div className="flex gap-x-4">` → `flex flex-wrap gap-2`.
  - `grid.insumos.tsx` línea ~41: `grid grid-cols-4 gap-6 p-2` → `grid grid-cols-[repeat(auto-fill,minmax(min(240px,100%),1fr))] gap-4 p-2` (ya existía con 4 columnas fijas, por eso se aplastan en teléfono).
- **Verify**: VC sobre los 2 archivos; `grep -c "grid-cols-4" src/components/insumos/grid.insumos.tsx` = 0; en el navegador a 375 px `document.documentElement.scrollWidth` = 375.
- **Start rung**: 1

## TODO

- [x] 1 Tokens y fuentes — rung 3 (3 intentos: rung 1 dejó `:root {:root {` que rompió el build; rung 2 corrigió referencias de fuente; rung 3 arregló el CSS y el layout de sign-in)
- [x] 2 Shell con navegación superior — rung 3
- [x] 3 Pastillas de estado y prioridad — rung 1
- [x] 4 Datos nuevos del Resumen — rung 3
- [x] 5 Componentes visuales del Resumen — rung 2
- [x] 6 Página Resumen — rung 3
- [x] 7 Página Mi bandeja — rung 3
- [x] 8 Encabezados de Bitácora, Respuestas e Insumos — rung 3 (2 intentos: el plan no listaba `responses-search-bar.tsx` ni `input.search.grid.tsx`; error del plan, no del worker)
- [x] 9 Inicio de sesión — rung 1
- [x] 10 Columna "Sin mover" sin salto de línea (vuelta 2) — rung 1
- [x] 11 Botón de descarga en las 3 gráficas (vuelta 2) — rung 2
- [x] 12 Marco de página único (vuelta 3) — rung 3
- [x] 13 Ritmo de tarjetas del Resumen y Mi bandeja (vuelta 3) — rung 2
- [x] 14 Respuestas e Insumos (vuelta 3) — rung 3
- [x] 15 Bitácora: un marco y pastillas planas (vuelta 3) — rung 3 (2 intentos: el lint de las celdas ya fallaba antes; se corrigió, incluidos los errores de `key` de la consola)
- [x] 16 Ajustes finales tras revisar en el navegador (vuelta 3) — rung 1
- [x] 17 Resumen sin desbordarse en móvil (vuelta 3) — rung 2 (2 intentos: mi diagnóstico inicial apuntó a la tarjeta; la causa real era el `minmax(440px)` de la cuadrícula)
- [x] 18 Insumos en móvil (vuelta 3) — rung 1

**Fuera de esta vuelta** (necesitan backend o más diseño): mediana de tiempo a resolución e historial de estados
(requiere tabla de historial), mapa de calor por hora (RPC nueva), comparación "a esta hora ayer",
vistas guardadas y panel de detalle en Bitácora, vista de tarjetas en Bitácora, arrastrar tarjetas en Mi bandeja,
conteo de usos en Respuestas (requiere columna), colonias más reportadas.

## Reporte

| Paso | Rung que pasó | Intentos |
| --- | --- | --- |
| 1 Tokens y fuentes | 3 | 3 |
| 2 Shell superior | 3 | 1 |
| 3 Pastillas | 1 | 1 |
| 4 Datos Resumen | 3 | 1 |
| 5 Componentes Resumen | 2 | 1 |
| 6 Página Resumen | 3 | 1 |
| 7 Mi bandeja | 3 | 1 |
| 8 Encabezados | 3 | 2 |
| 9 Inicio de sesión | 1 | 1 |
| 10 "Sin mover" sin salto (vuelta 2) | 1 | 1 |
| 11 Botones de descarga (vuelta 2) | 2 | 1 |
| 12 Marco de página único (vuelta 3) | 3 | 1 |
| 13 Ritmo de tarjetas (vuelta 3) | 2 | 1 |
| 14 Respuestas e Insumos (vuelta 3) | 3 | 1 |
| 15 Bitácora (vuelta 3) | 3 | 2 |
| 16 Ajustes finales (vuelta 3) | 1 | 1 |
| 17 Resumen en móvil (vuelta 3) | 2 | 2 |
| 18 Insumos en móvil (vuelta 3) | 1 | 1 |

Pasos fallidos: ninguno. Verificación final: `pnpm build` compila; `tsc` sin errores fuera de `__tests__` (los 3 errores de `__tests__` ya existían).
Lección: Haiku bajo sirve para cambios de clases y colores en 1–3 archivos; CSS global y lógica de datos conviene empezarlos en rung 3. Agregar `pnpm build` al Verify de cualquier paso que toque CSS.

## Revisión (archivos y cambios)

Rama `feat/redesign-cyan`, 29 archivos, +1112 / −337. Nada commiteado.

- **Tema**: `src/app/globals.css` (paleta Uzu como `--color-uzu-*`, primary cian, radio 1rem, utilidades `.lbl` y `.font-num`), `src/app/layout.tsx` (Montserrat + Raleway, `lang="es"`).
- **Navegación**: nuevos `src/components/app-topbar.tsx` (barra superior con Resumen, Mi bandeja, Bitácora, Respuestas, Insumos y menú de usuario con cerrar sesión) y `src/components/app-shell.tsx`. Los layouts de `bitacora`, `respuestas`, `insumos` y `sign-in` ya no renderizan `<html>`/`<body>` ni el sidebar (antes había `<html>` anidado). `app-sidebar.tsx` y `nav-*.tsx` siguen en el repo sin uso.
- **Resumen (`/`)**: `src/app/page.tsx` reescrito con un solo rango de fechas; nuevos `src/components/resumen/` (HeroSummary, KpiCard, AttentionTable, InOutChart, RankedBars, StatusBar, AgingBars, SectionCard) y `src/lib/dashboard/resumen.ts` (atención requerida, alta prioridad abierta, antigüedad, entrada/salida diaria, casos del usuario). Los componentes viejos del dashboard quedan en el repo sin uso.
- **Mi bandeja (`/mi-bandeja`)**: nuevos `src/app/mi-bandeja/layout.tsx` y `page.tsx`; cada tarjeta abre el caso en `/bitacora?id=…`.
- **Bitácora / Respuestas / Insumos**: encabezados y contenedores blancos redondeados (`table.tsx`, `responses-section.tsx`, `responses-search-bar.tsx`, `insumos/page.tsx`, `input.search.grid.tsx`); pastillas de estado y prioridad con la paleta (`dataBitacoraColumns.ts`, `cells/status.tsx`, `cells/priority.tsx`).
- **Inicio de sesión**: `src/app/sign-in/page.tsx` con panel cian y formulario en tarjeta blanca.

## Pendientes y avisos

Cambios rápidos que puedes hacer tú (no vale la pena gastar tokens):
- Respuestas perdió la ayuda "Separa con comas para múltiples búsquedas (ej: obras, alumbrado)": vuelve a ponerla debajo del subtítulo en `src/components/responses/responses-search-bar.tsx`.
- El botón "Ver casos urgentes" lleva a `/bitacora` sin filtro: si la Bitácora acepta `?priority=alta`, agrégalo en `src/components/resumen/HeroSummary.tsx`.
- La tarjeta "Alta prioridad" no depende del rango de fechas (cuenta todos los abiertos); si la quieres por periodo, es un `.gte/.lte` en `getHighPriorityOpenCount`.
- Borra los componentes sin uso si ya no los quieres: `app-sidebar.tsx`, `nav-main.tsx`, `nav-user.tsx`, `team-switcher.tsx`, `dashboard/GlobalStadistics.tsx`, `UserStadistics.tsx`, `TodaySummaryCard.tsx`, `DashboardSection.tsx`.

Avisos:
- "Resueltos por día" se aproxima con `updated_at` de los casos resueltos porque no hay historial de estados.
- `getDailyInOut` trae filas y agrupa en el navegador; con más de 1,000 registros en el rango Supabase corta la respuesta (paginar o crear un RPC).
- Nada se revisó en el navegador: falta abrir la app con sesión iniciada y revisar cada pantalla.

## Vuelta 2

- `src/components/resumen/AttentionTable.tsx`: la columna "Sin mover" tiene ancho fijo (`w-24`) y `whitespace-nowrap`, así "4 d" ya no se parte.
- `src/app/page.tsx`: botón "Descargar" (PNG, JPG, PDF, SVG) en "¿Quién tiene más pendiente?", "Temas" y "Reportes externos". Manda al backend los títulos de antes ("Reportes por dependencias", "Solicitudes recibidas", "Reportes externos") y el rango de fechas del filtro. Solo aparece cuando hay datos.
- `src/components/dashboard/download-chart-btn.tsx`: `DropdownMenuTrigger asChild` (antes había un botón dentro de otro) y botón en pastilla. La lógica de descarga no cambió.
- Falta probarlo en el navegador con sesión iniciada: que la descarga funcione y que el archivo traiga el rango correcto.

## Vuelta 3 (impeccable: layout + polish)

Revisado en el navegador con sesión iniciada, a 1440 px y 375 px. El detector de impeccable no encontró problemas; todo salió de mirar las páginas.

- **Un solo marco**: utilidad `page-frame` en `globals.css` (máx. 1280 px, 20 px de margen en móvil y 32 px en escritorio). La usan la barra superior, el hero del Resumen, el Resumen y los layouts de Mi bandeja, Bitácora, Respuestas e Insumos. Antes cada página empezaba en un borde distinto.
- **Barra superior**: ícono dentro del círculo cian; en móvil el menú va en su propia fila con scroll horizontal.
- **Resumen**: fecha como "Viernes, 11 de diciembre"; titular más chico en móvil; título de cada tarjeta con 20 px de aire; "Requieren atención" con filas de una línea (texto completo al pasar el mouse) y sin la columna Dependencia en teléfono; la gráfica tiene leyenda y fechas "4 dic"; las cuadrículas ya no desbordan en móvil.
- **Mi bandeja**: titular más chico en móvil y sin el "·" sobrante en las tarjetas.
- **Bitácora**: un solo marco (antes tarjeta dentro de tarjeta), pastillas sin sombra y sin los errores de `key` en la consola.
- **Respuestas**: encabezado alineado a la izquierda como las demás páginas, de nuevo la ayuda "Separa con comas…", tarjetas de dependencia planas con hover cian.
- **Insumos**: "Filtrar:", aviso "Vista previa no disponible" cuando una imagen no carga, y en móvil la cuadrícula ya no aplasta las tarjetas.

Pendiente / avisos:
- La Bitácora tiene filas de alturas distintas: viene del contenido de las celdas (texto largo), no del marco. Se puede fijar una altura de fila con texto truncado si lo quieres.
- La ayuda de ⌘J en Respuestas vive en `response-form-sheet.tsx` y conserva su gris propio (`text-muted-foreground`), casi igual al de la marca.
- `.claude/launch.json` tiene una entrada nueva `zapopan-dev` (puerto 3100) para la vista previa; bórrala si no la quieres.

---

# PLAN · Loader (la "U" de Uzu) en cada página

Objetivo: mostrar el loader mientras cargan los datos en dashboard, bitácora, insumos, mi-bandeja y respuestas.
Reglas: skill `ponytail`, sin dependencias nuevas, texto en español. Verificación común (VC):
`pnpm exec tsc --noEmit 2>&1 | grep -v __tests__ | grep -c "error TS"` imprime `0` y `pnpm exec eslint <archivos del paso>` sin errores.
Los estilos `.cargando-u` / `@keyframes latido` ya existen en `src/app/globals.css` (no tocar).

## TODO
- [x] 1. Componente compartido `Loader` + `src/app/loading.tsx` + dashboard lo usa — rung 1
- [x] 2. Bitácora muestra el loader en la primera carga — rung 1
- [x] 3. Mi bandeja muestra el loader mientras carga — rung 2
- [x] 4. Respuestas muestra el loader en la primera carga — rung 1

## Pasos

### 1. Componente compartido
- **Goal**: un solo `Loader` reutilizable y que las páginas de servidor lo muestren al navegar.
- **Files**: `src/components/Loader.tsx` (nuevo), `src/app/loading.tsx` (nuevo), `src/app/page.tsx`
- **Instructions**:
  - `Loader.tsx`: `export function Loader()` que devuelve EXACTAMENTE el `<div role="status" ...>` que hoy está inline en `src/app/page.tsx` dentro de `{booting && (...)}` (div fixed inset-0 z-50, svg `.cargando-u`, `<span>Cargando…</span>`). Sin "use client".
  - `src/app/loading.tsx`: `import { Loader } from "@/components/Loader"; export default function Loading() { return <Loader />; }`
  - `src/app/page.tsx`: importa `Loader` y reemplaza el bloque inline por `{booting && <Loader />}`.
- **Verify**: VC; `grep -c "cargando-u" src/app/page.tsx` imprime `0`; `grep -rc "<Loader" src/app/page.tsx` imprime `1`.
- **Start rung**: 1

### 2. Bitácora
- **Goal**: loader a pantalla completa solo cuando `loading` es true y todavía no hay filas.
- **Files**: `src/components/bitacora/table.tsx`
- **Instructions**: importa `Loader` de `@/components/Loader`. Dentro del fragmento raíz de `DataTable`, antes del primer `<div className="flex flex-col gap-y-2 mb-6">`, agrega `{loading && dataBitacora.length === 0 && <Loader />}`. No toques nada más (los cambios de filtro/página siguen usando el estado `loading` actual de la tabla).
- **Verify**: VC; `grep -c "<Loader" src/components/bitacora/table.tsx` imprime `1`.
- **Depends on**: 1 · **Start rung**: 1

### 3. Mi bandeja
- **Goal**: loader mientras llegan los casos abiertos y los resueltos de hoy.
- **Files**: `src/app/mi-bandeja/page.tsx`
- **Instructions**: agrega `const [loading, setLoading] = useState(true);`. Cambia el `useEffect` a: `Promise.all([getMyOpenCases().then(setCases), getMyResolvedToday().then(setResolved)]).catch(() => {}).finally(() => setLoading(false));`. En el JSX, justo dentro del `<div className="flex flex-col gap-3.5">` raíz, antes del primer hijo, agrega `{loading && <Loader />}`; importa `Loader` de `@/components/Loader`. En el ternario `cases.length === 0 ? (<p>No tienes casos abiertos.</p>)`, cámbialo a `!loading && cases.length === 0` y ajusta para que no muestre el mensaje mientras carga (si `loading`, no renderices ni el mensaje ni las columnas).
- **Verify**: VC; `grep -c "<Loader" src/app/mi-bandeja/page.tsx` imprime `1`; 3 checks: el mensaje "No tienes casos abiertos." no aparece mientras `loading`; el loader desaparece también si una petición falla; no hay otras variables nuevas.
- **Depends on**: 1 · **Start rung**: 2

### 4. Respuestas
- **Goal**: loader en la primera carga (sin respuestas aún), no en cada tecla de la búsqueda.
- **Files**: `src/components/responses/responses-section.tsx`
- **Instructions**: importa `Loader` de `@/components/Loader`. Al inicio del `<div className="pb-10">` raíz agrega `{isFetchingResponses && responses.length === 0 && <Loader />}`. No toques nada más.
- **Verify**: VC; `grep -c "<Loader" src/components/responses/responses-section.tsx` imprime `1`.
- **Depends on**: 1 · **Start rung**: 1

### Insumos
Cubierta por `src/app/loading.tsx` (paso 1): es página de servidor y Next muestra ese archivo mientras se resuelven `getUserId/getLabels/getInsumos`.

## Revisión

Archivos modificados (todos pasaron tsc = 0 errores y eslint limpio; no se probó en navegador):
- src/components/Loader.tsx (nuevo): overlay a pantalla completa con la "U" pulsando (clase `.cargando-u` de globals.css).
- src/app/loading.tsx (nuevo): muestra `<Loader />`; cubre insumos y navegación de páginas de servidor.
- src/app/page.tsx: el bloque inline del loader se reemplazó por `{booting && <Loader />}`.
- src/components/bitacora/table.tsx: `{loading && dataBitacora.length === 0 && <Loader />}` (solo primera carga).
- src/app/mi-bandeja/page.tsx: estado `loading`, `Promise.all(...).catch().finally(setLoading(false))`, loader y oculta el mensaje vacío mientras carga.
- src/components/responses/responses-section.tsx: `{isFetchingResponses && responses.length === 0 && <Loader />}`.

Tabla de escalado: paso 1 rung 1 (1 intento), paso 2 rung 1 (1), paso 3 rung 2 (1), paso 4 rung 1 (1). Sin pasos fallidos.

Pendientes simples para el usuario (rápidos de cambiar, no vale gastar tokens):
- El loader de insumos/loading.tsx es pantalla completa y tapa la barra superior; si se prefiere dentro del contenido, cambiar `fixed inset-0` por `absolute`/relativo en Loader.tsx.
- En bitácora y respuestas, si una petición se queda colgada el loader no se quita (no hay timeout).
- Mi bandeja: si una de las dos peticiones falla, la otra aún puede quedar sin mostrarse; es el comportamiento pedido.
