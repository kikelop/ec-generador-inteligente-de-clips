# Mejoras de producto — AI Clip Master V2 (El Confidencial)

## Contexto
El producto actual (AI Clip Master V2) permite subir un video/audio, analizar con IA para detectar clips virales y revisar los momentos sugeridos con sus timecodes, copy y score. El usuario principal es el equipo de video, que decide que clips cortar y luego lleva esos momentos a su herramienta de edicion (Premiere, DaVinci, etc.).

---

# Mejoras ya implementadas

## Migración completa de Tailwind CDN a MUI sx prop
- Todos los componentes usan el sistema de estilos de MUI en lugar de clases Tailwind
- Theme unificado con tokens de color dark/light

## Copy para publicar en cada clip
- Campos `suggestedCaption`, `suggestedHashtags`, `suggestedCTA` en cada clip
- Seccion desplegable "Copy para publicar" en las cards del detalle de proyecto
- Botones de copiar individual (caption, hashtags, CTA) y "Copiar todo"

## Editor de clip con video + transcripcion
- Layout a dos columnas: transcripcion a la izquierda, video mock + timeline a la derecha
- Timeline estilo CapCut con handles arrastrables para ajustar inicio/fin
- Busqueda en transcripcion con highlight y contador de coincidencias
- Click en palabras del transcript para ajustar puntos de corte

## Creador de clip manual (CapCut Editor)
- Editor fullscreen para crear clips desde cero con el mismo layout
- Seleccion de rango via transcript o timeline

## Slider de duracion unificado
- Control de rango min-max en un solo slider en UploadDialog y ParamsDrawer
- `avgDuration` calculado automaticamente desde presets de plataforma

## Sistema de biblioteca con carpetas
- Proyectos agrupados por video fuente
- Carpetas para organizar proyectos
- Renombrado inline de proyectos, clips y carpetas
- Filtros por fecha, busqueda y categoria

---

# 4 Mejoras propuestas (siguiente iteracion)

Apuntan a acelerar el flujo de decision del equipo de video y la conexion con su herramienta de edicion (NLE).

---

## 1. Exportar EDL para Premiere / DaVinci

### Por que
El equipo de video decide los clips en esta herramienta pero el montaje lo hace en Premiere o DaVinci. Actualmente no hay forma de llevar esos timecodes al NLE de forma directa. Un archivo EDL (Edit Decision List) es el formato estandar que todos los editores de video saben importar: los clips aparecen como marcadores sobre el timeline del video original con titulo y timecodes.

### Que hacer
- Boton **"Exportar EDL"** en la vista de detalle de proyecto (junto a "Regenerar nuevos clips")
- Genera un archivo `.edl` (CMX 3600) con una entrada por clip, incluyendo timecodes de inicio/fin y titulo como comentario
- El editor importa el EDL en Premiere (File → Import) o DaVinci (File → Import EDL) y los clips aparecen como cortes en el timeline

### Formato EDL (CMX 3600)
```
TITLE: Masterclass_Finanzas_2025
FCM: NON-DROP FRAME

001  AX       V     C        00:02:15:00 00:03:45:00 00:02:15:00 00:03:45:00
* FROM CLIP NAME: El secreto del exito en marketing digital
* COMMENT: Score 9.4 | Educativo

002  AX       V     C        00:10:45:00 00:12:10:00 00:10:45:00 00:12:10:00
* FROM CLIP NAME: Anecdota del primer cliente
* COMMENT: Score 8.8 | Storytelling
```

### Archivos a tocar
| Archivo | Cambio |
|---|---|
| `utils.ts` | Funcion `generateEDL(clips: Clip[], projectName: string): string` |
| `screens/LibraryScreen.tsx` | Boton de export EDL en la barra de acciones del detalle de proyecto |

### Esfuerzo estimado: ~2h

---

## 2. Duplicar clip y adaptar a otra plataforma

### Por que
El equipo de video a menudo necesita publicar el mismo momento en varias plataformas con cortes ligeramente distintos: un clip de 60s para LinkedIn se recorta a 30s para TikTok. Actualmente hay que crear un clip manual desde cero para cada plataforma. Duplicar y adaptar ahorra mucho tiempo.

### Que hacer
- Boton **"Duplicar para otra plataforma"** en cada clip card (icono `ContentCopy` + menu de plataforma)
- Al duplicar: crea una copia del clip con la plataforma seleccionada, ajustando automaticamente los limites de duracion recomendados (ej: si el clip de LinkedIn dura 65s y se duplica para TikTok, sugiere recortar a 30-45s)
- El clip duplicado se marca como `isManual` y se abre directamente en el editor para ajustar el corte
- Indicador visual de "familia de clips" (clips que comparten el mismo origen se agrupan sutilmente)

### Archivos a tocar
| Archivo | Cambio |
|---|---|
| `types.ts` | Anadir `duplicatedFrom?: string` a `Clip` (referencia al clip original) |
| `screens/LibraryScreen.tsx` | Boton duplicar en card, menu de plataforma, logica de creacion |
| `App.tsx` | Handler para duplicar clip (variante de `handleAddManualClip`) |

### Esfuerzo estimado: ~2.5h

---

## 3. Etiquetas de seccion tematica por clip

### Por que
En medios como El Confidencial, los videos largos (entrevistas, debates, programas) cubren multiples temas. Saber que un clip trata sobre "economia", "politica exterior" o "tecnologia" permite al equipo de video asignar rapidamente cada clip al canal o cuenta correcta y priorizar segun la agenda informativa del dia.

### Que hacer
- Anadir campo `tags: string[]` al tipo `Clip` en `types.ts`
- Los tags se generarian por la IA (mock por ahora con 1-3 tags por clip en `mockData.ts`)
- Mostrar los tags como `<Chip>` debajo del titulo en las cards del detalle de proyecto
- Permitir editar/anadir tags manualmente (chip "+" → TextField inline)
- Filtro por tag en la vista de proyecto (chips clicables arriba de la lista, similar al filtro por categoria existente)

### Archivos a tocar
| Archivo | Cambio |
|---|---|
| `types.ts` | Anadir `tags?: string[]` a `Clip` |
| `mockData.ts` | Anadir tags a los clips mock (ej: "Inteligencia Artificial", "Productividad", "Futuro") |
| `screens/LibraryScreen.tsx` | Renderizar chips de tags en cards, chip "+" para anadir, barra de filtro por tags |
| `App.tsx` | El handler `handleUpdateClip` ya cubre la actualizacion |

### Esfuerzo estimado: ~3h

---

## 4. Vista de timeline visual del video completo

### Por que
Actualmente los clips se ven como una lista/grid. Un editor de video necesita entender rapidamente como se distribuyen los clips a lo largo del video original: hay huecos? se solapan? se concentran al inicio? Una barra de timeline proporciona esta vision de un vistazo y es un lenguaje visual que los equipos de video ya manejan (similar a Premiere/DaVinci).

### Que hacer
- Componente `ProjectTimeline` que muestra una barra horizontal representando la duracion total del video
- Cada clip se renderiza como un bloque coloreado posicionado proporcionalmente (`left` y `width` en %)
- Tooltip on hover con titulo, score y duracion del clip
- Click en bloque → abre el editor de ese clip
- Se muestra en la parte superior de la vista de detalle de proyecto, entre el header y los filtros

### Archivos a tocar
| Archivo | Cambio |
|---|---|
| `components/ProjectTimeline.tsx` | **Nuevo componente** - barra horizontal con bloques posicionados por clip |
| `screens/LibraryScreen.tsx` | Integrar `ProjectTimeline` en la vista de detalle, pasando clips y duracion total |

### Esfuerzo estimado: ~2.5h

---

## Orden de implementacion recomendado

| # | Mejora | Razon |
|---|---|---|
| 1 | Exportar EDL | Conecta la herramienta con el flujo real del equipo de video |
| 2 | Timeline visual | Complementa el EDL con vision espacial de los clips |
| 3 | Etiquetas tematicas | Organizacion para distribucion multi-canal |
| 4 | Duplicar a plataforma | Ahorro de tiempo en multi-plataforma |

## Verificacion post-implementacion
1. `npx tsc --noEmit` limpio despues de cada feature
2. Visual en localhost:3000:
   - Export EDL descarga archivo valido importable en Premiere/DaVinci
   - Timeline muestra bloques posicionados correctamente con tooltips
   - Tags visibles en clips, editables inline, filtrables por chip
   - Duplicar clip abre el editor con la nueva plataforma y duracion ajustada
