# Arcana Tarot — Academia Interactiva y Mesa de Tiradas (PWA)

Aplicación web progresiva (PWA) instalable para aprender el significado de las **78 cartas del Tarot Rider-Waite-Smith** (tanto **Al Derecho** como **Invertidas 180°**) y dominar los principales esquemas de tiradas de forma práctica e interactiva.

## 🌐 Jugar e Instalar como Aplicación

Abre la aplicación publicada en GitHub Pages:

👉 **https://orudeflau.github.io/ArcanaTarot/**

### Cómo instalarla en tu dispositivo (funciona sin conexión)
- **Android (Chrome / Edge):** Abre el enlace, pulsa el botón **«Instalar App»** en la barra superior (o el menú `⋮` → *Instalar aplicación*).
- **iPhone / iPad (Safari):** Abre el enlace, pulsa **Compartir** y selecciona **«Añadir a pantalla de inicio»**.
- **Ordenador (Chrome / Edge):** Pulsa el icono de instalación en el extremo derecho de la barra de direcciones.
- **Modo sin conexión total:** Dentro del botón **«Instalar App»**, pulsa **«Guardar las 78 cartas sin conexión»** para almacenar toda la baraja ilustrada en caché local.

## ✨ Funcionalidades Principales

1. **Academia de Cartas (5 modos de práctica):**
   - **Significado (Derecho e Invertido):** Preguntas con distractor de polaridad opuesta para distinguir con precisión cada orientación.
   - **Duelo ¿Al Derecho o Invertida?:** Identifica qué orientación corresponde a cada interpretación y observa la carta girar 180°.
   - **Reconocimiento Visual:** Oculta el título inferior de la ilustración para entrenar la lectura pura del simbolismo Rider-Waite-Smith.
   - **Contexto Real (Amor y Trabajo):** Practica la aplicación de cada carta en consultas amorosas y laborales.
   - **Flashcards Activas:** Repaso con tarjetas 3D giratorias y seguimiento independiente de dominio **Al Derecho** e **Invertida**.
2. **Maestro de Tiradas (3 entrenadores):**
   - **¿Qué tirada elegir?** Casos diagnósticos para elegir el esquema ideal según la pregunta del consultante.
   - **Esquemas y Orden de Colocación:** Practica la geometría real y el orden exacto de colocación (1 → N) de 9 tiradas, con guía paso a paso.
   - **Casos Reales de Lectura:** Ejercicios de síntesis integrada combinando 3 cartas con distintas orientaciones.
3. **Mesa de Tiradas Interactiva (10 esquemas reales):**
   - *Carta del Día (1)*, *Claridad Sí/No Matizado (3)*, *Pasado-Presente-Futuro (3)*, *A Favor-Bloqueo-Consejo (3)*, *Mente-Corazón-Acción (3)*, *La Cruz Simple (5)*, *Los Dos Caminos (5)*, *El Espejo de las Relaciones (5)*, *La Herradura (7)* y *La Cruz Celta Clásica (10)*.
   - **Abanico interactivo** para elegir tus propias cartas en orden o **Tirada Rápida**, modo autoevaluación, síntesis panorámica elemental/numérica y **Diario de Lecturas** exportable en `.txt`.
4. **Grimorio Completo (78 Cartas) y Guía de Fundamentos:**
   - Ilustraciones integradas de las 78 cartas, giro global 180°, filtros por palo y dominio, fichas detalladas (simbolismo, las 4 lentes de inversión, amor, trabajo, consejo, reflexión y Sí/No) y guía de fundamentos del Tarot.

## 🛠️ Estructura del Proyecto

- `index.html` — Estructura principal y metadatos PWA
- `manifest.webmanifest` — Manifiesto instalable con iconos y accesos directos
- `sw.js` — Service Worker con soporte offline para la app y las 78 cartas
- `css/styles.css` — Sistema de diseño en CSS puro (sin dependencias CDN)
- `js/cards-data.js` — Base de datos completa de las 78 cartas
- `js/spreads-data.js` — 10 tiradas, guías paso a paso, casos y fundamentos
- `js/app.js` — Motor interactivo del juego, simulador, diario y PWA
- `assets/cards/` — Las 78 ilustraciones optimizadas en WebP
- `assets/card-back.webp` y `assets/icons/` — Reverso simétrico e iconos de la app
- `scripts/build_standalone.py` — Genera una versión HTML autocontenida en un solo archivo