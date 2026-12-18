# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Una vista de la vida en semanas para Obsidian: toda tu vida como una cuadrícula de celdas en forma de corazón (52 columnas = semanas del año, cada fila = un año), con un diario integrado, eventos y copia de seguridad en JSON (importar/exportar) compatible con la aplicación Android **Life Calendar**.

> Basado en la idea de [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) de WaitButWhy. El estilo visual es el mismo: las semanas vividas son corazones rojos ♥, las semanas futuras son corazones grises ♡, las semanas de cumpleaños son verdes, los eventos son corazones de su propio color y las semanas que tienen entradas de diario llevan un punto amarillo.

## Instalación

### Desde el catálogo de plugins de la comunidad

1. En Obsidian: **Ajustes → Plugins de la comunidad → Explorar**.
2. Busca **My Life Calendar** — el plugin aparece en el catálogo de Obsidian con este nombre, no solo como Life Calendar — e instálalo.
3. Activa el plugin y desactiva el **Modo restringido** si se te solicita.

> Instalación manual (si el plugin aún no aparece en el catálogo, por ejemplo, mientras la solicitud está en revisión):
>
> 1. Descarga la última versión o compílalo desde el código fuente (ver más abajo).
> 2. Copia la carpeta con `main.js`, `manifest.json`, `styles.css` en tu bóveda:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. En Obsidian: **Ajustes → Plugins de la comunidad → Recargar plugins** (o reinicia Obsidian) y luego activa **My Life Calendar**.

## Primer inicio (configuración inicial)

Cuando activas el plugin por primera vez, te pide tu **fecha de nacimiento** (obligatoria — la cuadrícula empieza a partir de ella). Después de guardar, el plugin crea sus propias carpetas para que nunca entren en conflicto con tus otras notas:

- `Life Calendar/Journal/` — entradas diarias del diario, un archivo por día (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — eventos en el frontmatter YAML (`date`, `color`, `title`);
- `Life Calendar/backup.json` — archivo de copia de seguridad JSON (importar/exportar).

Todas las rutas se pueden configurar en los ajustes del plugin.

## Funciones

- **Cuadrícula de la vida**: corazones para cada semana desde tu fecha de nacimiento durante toda la esperanza de vida (100 años por defecto, configurable entre 50 y 120).
- **Leyenda**: fecha de nacimiento, hoy, edad (años + semanas), número de semanas con entradas.
- **Información emergente**: pasa el cursor sobre un corazón para ver las entradas de esa semana. En las semanas con entradas aparece una información emergente interactiva con una paleta de colores (8 colores) y una paleta de anillos (8 colores de anillo) — haz clic en una muestra para recolorear el corazón, haz clic de nuevo (o en el botón ✕) para restablecerlo. Los ajustes se guardan y se aplican al instante.
- **Clic en una semana**: abre la ventana de la semana con las entradas del diario y los eventos de esa semana. Cada entrada tiene **📄 Open note** para abrir el archivo del día.
- **Planes y resultados del año**: haz clic en la edad de la izquierda para editar el plan del año, o en el año de la derecha para escribir sus resultados. Las notas son archivos Markdown `YYYY-plan.md` y `YYYY-summary.md` en `Life Calendar/Years/`, y un punto junto a la etiqueta indica que la nota está rellenada.
- **Modo de cuadrícula anual 🗓**: el botón **🗓 Years** de la barra de herramientas cambia la cuadrícula semanal por una cuadrícula de una celda por año (10 columnas, 5 en pantallas estrechas) coloreada según las zonas de la vida (con transiciones de color diagonales cuando las zonas cambian dentro de un año), con la etiqueta del año y de la zona actual, además de puntos marcadores para planes, resultados, entradas de diario y eventos. **📅 Weeks** vuelve a la cuadrícula de corazones estándar. Haz clic en cualquier año para abrir su vista detallada: plan y resultados con botones de edición, zonas de la vida, entradas de diario (Markdown renderizado con etiquetas de chips y un botón para abrir la nota del día) y eventos.
- **➕ Add journal entry**: fecha + texto → añade al archivo del día en `Life Calendar/Journal/`.
- **Eventos**: añadir / editar / eliminar (fecha, título, color) mediante la ventana de eventos o la paleta de comandos. Los eventos se muestran como corazones de colores en la cuadrícula.
- **Zonas de la vida 🎨**: marca periodos de la vida (por ejemplo, escuela, universidad, carrera) con un fondo pastel a lo largo de las semanas que abarcan. Ábrelo con el botón **Zones** de la barra de herramientas o desde la paleta de comandos: añade un título, fechas de inicio y fin, y elige un color pastel. Cuando las zonas se solapan, se muestra el color de la zona más reciente; la información emergente enumera todas las zonas superpuestas. Las zonas se guardan en los ajustes y se incluyen en la copia de seguridad.
- **Exportar copia de seguridad 📤**: genera `Life Calendar/backup.json` con todos los datos del plugin: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (el formato JSON exacto que importa el BackupManager de la aplicación Android), además de claves extra que la aplicación Android ignora (`ignoreUnknownKeys`): `zones`, `yearNotes` (planes y resultados anuales), `custom` (colores y anillos por semana) y `settings` (carpetas, rutas de los archivos de eventos y de exportación, idioma). Importa el archivo en la aplicación Android (Perfil → copia de seguridad) o en otra bóveda de Obsidian.
- **Importar copia de seguridad 📥**: restaura la copia como una instantánea completa de la bóveda de origen — la fecha de nacimiento y la esperanza de vida, los ajustes (carpetas, rutas de archivos, idioma), las entradas del diario, los eventos, los planes y resultados anuales, las zonas y los colores/anillos de las semanas se reproducen todos a partir del archivo; los días de diario, eventos, notas anuales, zonas y estilos de semana personalizados existentes se reemplazan. Las copias de seguridad antiguas que no tienen las claves extra más recientes (`zones`, `yearNotes`, `custom`, `settings`) siguen siendo compatibles: esas secciones se dejan intactas, mientras que las entradas, los eventos y la fecha de nacimiento/esperanza de vida se restauran. Úsalo para trasladar tu calendario a una nueva cuenta de Obsidian o para restaurar desde una exportación de Android.
- **Feed 📜**: todo el diario en una sola lista — el botón **Feed** de la barra de herramientas abre una ventana con todas las entradas agrupadas por año, mes y día. Búsqueda de texto, filtro por rango de fechas, filtro "solo con imágenes", alternar el orden (más recientes primero / más antiguos primero), además de abrir la nota del día (**📄**), editar, eliminar y reordenar entradas directamente desde la lista.
- **Comandos** (paleta de comandos):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Zonas de la vida (periodos de la vida)

Las Zonas de la vida te permiten marcar periodos de la vida — escuela, universidad, trabajo, matrimonio, etc. — con una banda pastel continua a lo largo de las semanas que abarcan, para que puedas ver de un vistazo a qué etapa de la vida pertenecía cada semana.

### Cómo crear una zona

1. Abre la vista **Life Calendar**.
2. Haz clic en el botón **🎨 Zones** de la barra de herramientas, o ejecuta el comando `My Life Calendar: Zones (add / edit / delete)`.
3. En la ventana **Zones**, haz clic en **➕** (Add).
4. Rellena el formulario:
   - **Name** — por ejemplo, "University" (obligatorio);
   - **Start date** — el día en que comenzó el periodo;
   - **End date** — el día en que terminó el periodo (no puede ser anterior al inicio);
   - **Color** — elige uno de los 8 colores pastel de la paleta.
5. Haz clic en **Save**. La zona se pinta en la cuadrícula como una banda sólida que empieza en la semana que contiene la fecha de inicio y termina en la semana que contiene la fecha de fin.

### Editar y eliminar

- **Editar**: abre la ventana Zones y haz clic en la fila de la zona — se abre el formulario de edición con los mismos campos.
- **Eliminar**: en la ventana Zones, haz clic en **🗑** junto a la zona.

### Cómo se ve

- La banda es un **relleno continuo** detrás de los corazones: sin huecos entre las celdas de corazón ni entre años.
- El relleno está en la **capa más baja** — cambiar el color o el anillo de un corazón nunca oculta la zona que hay detrás.
- **Zonas superpuestas**: cuando dos zonas cubren las mismas semanas, se muestra encima el color de la zona con la **fecha de inicio posterior**; al pasar el cursor sobre una semana así, la información emergente enumera **todas** las zonas superpuestas (con sus rangos de fechas).
- La banda de la zona es solo un marcador visual: no crea notas ni eventos.

### Dónde se guardan las zonas

Las zonas se guardan en los ajustes del plugin. Cuando **📤 exportas** una copia de seguridad, las zonas se escriben en `backup.json` bajo la clave `zones` (el color como ARGB, igual que los eventos). **📥 Import** reemplaza las zonas de la bóveda por las zonas de la copia de seguridad. La aplicación Android ignora la clave `zones`, por lo que el archivo sigue siendo compatible.

## Feed de entradas 📜

El Feed es una única lista cronológica de todas las entradas del diario de `Life Calendar/Journal/`. Es útil para explorar todo el historial de una vez, encontrar una entrada por texto o imágenes y editarla sin abrir archivos manualmente.

### Cómo abrirlo

1. Abre la vista **Life Calendar**.
2. Haz clic en el botón **📜 Feed** de la barra de herramientas.

### Qué puede hacer

- **Agrupación**: las entradas se agrupan por año → mes → día; cada encabezado de día muestra la fecha y el día de la semana.
- **Búsqueda de texto**: el campo de búsqueda filtra las entradas por contenido (se incluyen los enlaces wiki y los pies de foto de las imágenes).
- **Filtro por rango de fechas**: los campos **From** / **To** limitan el rango visible.
- **Solo con imágenes**: una casilla de verificación conserva únicamente las entradas que contienen `![[images]]`.
- **Ordenación**: el conmutador ⬇/⬆ alterna entre más recientes primero y más antiguos primero.
- **Acciones de entrada** (arriba a la derecha de cada tarjeta):
  - **📄** — abrir la nota del día (el archivo `DD.MM.YYYY.md`);
  - **▲ / ▼** — mover la entrada hacia arriba/abajo dentro del día (reordena los bloques en el archivo del día);
  - **✏️** — editar la fecha y el texto (se conservan los enlaces wiki y las imágenes);
  - **🗑** — eliminar la entrada (con confirmación).

Las entradas se muestran como Markdown en vivo: los enlaces wiki son clicables y las imágenes se ven directamente en la lista.

## Ajustes

- Fecha de nacimiento
- Esperanza de vida (50–120 años)
- Idioma: automático (idioma de Obsidian) / ruso / inglés
- Carpeta del diario, archivo de eventos, rutas del archivo de exportación
- Zonas de la vida (añadir / editar / eliminar mediante la ventana Zones)
- Restablecer colores/anillos de los corazones

## Desarrollo

Requisitos: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Apoya el proyecto

La aplicación es gratuita y sin anuncios, desarrollada en mi tiempo libre. Puedes apoyarla de estas formas:

- ⭐ dándole una estrella al repositorio;
- contándoles a tus amigos sobre el proyecto;
- informando de errores e ideas en Issues.

**Apoyo económico:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Criptomonedas:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Contactos

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — preguntas, comentarios e ideas.

## Licencia

MIT
