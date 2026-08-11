# Especificación de Requerimientos para la Renovación del Sitio Web Personal (niunmango.github.io)

**Destinatario:** Antigravity (AI Assistant / Dev Tool)  
**Propietario:** Ing. Ramiro García Poggi  
**Fecha:** Agosto 2026  

---

## 1. Diagnóstico del Sitio Actual

Un análisis de `https://niunmango.github.io/` evidencia las siguientes oportunidades clave de mejora:

1. **Perfil y narrativa desactualizados:**  
   * La descripción actual se enfoca en roles de *Solutions Engineer* orientado a Contact Centers, VoIP y Ventas Técnicas.
   * No refleja la trayectoria académica actual, la dirección departamental universitaria ni los desarrollos recientes en Inteligencia Artificial local, energías renovables y tecnología educativa.
2. **Canales de contacto obsoletos:**  
   * Presencia de enlaces a Yahoo Mail, Facebook Messenger y Twitter legacy.
   * Falta de integración con canales profesionales y de repositorio modernos.
3. **Estructura y contenido incompleto:**  
   * El blog tiene entradas de prueba ("First Post").
   * El pie de página indica copyright 2023.
   * La plantilla visual luce rígida y no aprovecha un diseño web moderno (responsive, limpio, accesible y centrado en la marca personal).

---

## 2. Visión y Objetivos del Nuevo Sitio

El sitio debe consolidarse como un **hub personal y profesional integrado**, proyectando las tres facetas principales de Ramiro García Poggi:

1. **Académica y Docente (Gestión e Investigación EduTech):**
   * Director del Departamento de Ciencia y Tecnología (CURZAS - Universidad Nacional del Comahue).
   * Docente universitario en Razonamiento, Resolución de Problemas y Matemática (Universidad Nacional de Río Negro).
   * Magíster en Educación en Entornos Virtuales (UNPA) e Ingeniero Electrónico (UBA).
2. **Técnica, IA & Energías Renovables:**
   * Especialista en infraestructura open source, containerización (Docker/Podman), Linux (Ubuntu/Kubuntu/Pop!_OS) y Python.
   * Implementación de entornos local/edge de IA (Ollama, OpenClaw, ZeroClaw, PicoClaw, asistentes de terminal).
   * Simulación y diseño de microredes híbridas de energías renovables (solares/eólicas) con System Advisor Model (SAM).
3. **Divulgación, Comunidad y Proyectos Personales:**
   * Producción de contenidos educativos y multimedia (podcasts, videos con OBS/Kdenlive/Audacity).
   * Impulsor de eventos de software libre (org. FLISOL en CURZAS).
   * Difusión institucional deportiva (Club Social y Deportivo Boulevard - canotaje, triatlón).
   * Proyectos de narrativa y literatura regional.

---

## 3. Arquitectura de Información Propuesta

* **Header / Navegación:**
  * `Inicio` (Home / Manifest)
  * `Sobre mí` (Bio profesional & académica)
  * `Docencia & Gestión` (Cátedras, dirección departamental, publicaciones/ensayos)
  * `Proyectos & Lab` (IA local, energías renovables, software libre)
  * `Blog / Artículos` (Notas técnicas, reflexiones en educación y tecnología)
  * `Contacto`

* **Sección Hero (Portada):**
  * **Título/Tagline:** *Ing. Ramiro García Poggi | Educación, IA Local, Energías Renovables & Software Libre.*
  * **Resumen ejecutivo:**
    > Ingeniero Electrónico (UBA) y Magíster en Educación en Entornos Virtuales (UNPA). Director del Departamento de Ciencia y Tecnología en CURZAS (UNComa) y Docente en UNRN. Apasionado por la soberanía tecnológica, los sistemas abiertos, las arquitecturas eólicas/solares y la integración de inteligencia artificial en la enseñanza.
  * **CTAs principales:** `[ Ver Proyectos ]` `[ Contactar ]` `[ Descargar CV ]`

* **Sección "Áreas de Enfoque" (Grid interactiva):**
  1. **Gestión Académica & Educación Virtual:** Coordinación universitaria, diseño pedagógico en entornos virtuales, investigación en modelos de aprendizaje autorregulado.
  2. **Inteligencia Artificial Edge & Open Source:** Despliegue local de LLMs, automatización en terminal y contenedores aislados.
  3. **Energías Renovables & Microredes:** Modelado y cálculo de eficiencia para sistemas eólicos y fotovoltaicos híbridos aislados.
  4. **Divulgación & Comunicación Digital:** Creación de podcasts educativos, producción de video e identidad digital comunitaria.

* **Sección Proyectos Destacados (Cards con enlaces a GitHub/Demos):**
  * Organización FLISOL (CURZAS/UNComa).
  * Simulación de Microredes de Energía Renovable (SAM).
  * Entornos de Agentes e IA Local (Ollama / Open Source Tools).
  * Proyectos Comunitarios y Deportivos (Club Boulevard - Canotaje).

---

## 4. Requerimientos Técnicos y Estéticos para Antigravity

1. **Stack Tecnológico Recomendado:**
   * **Generador Estático:** Hugo, Astro o Jekyll (para fácil alojamiento en GitHub Pages).
   * **CSS Framework:** Tailwind CSS o Pico.css para un acabado moderno, ultra liviano y responsive.
   * **Soporte Bilingüe / Idioma:** Idioma principal Español, con opción o sección en Inglés si se requiere.
   * **Dark / Light Mode:** Cambio de tema integrado.

2. **Optimizaciones de UX/UI y Performance:**
   * Tipografía limpia y legible (ej. Inter, Plus Jakarta Sans, Fira Code para snippets).
   * Sin elementos huérfanos o páginas vacías/de prueba.
   * Optimización SEO básica (Open Graph tags, meta descripciones, favicons actualizados).
   * Pie de página con copyright dinámico (`© 2026 Ramiro García Poggi`), licencias Creative Commons/Open Source y enlaces sociales actualizados.

3. **Links Sociales a Configurar:**
   * LinkedIn
   * GitHub (`niunmango`)
   * YouTube / Podcast
   * Correo Institucional / Profesional
   * *(Eliminar Yahoo Mail y Facebook Messenger legacy)*.

---

## 5. Instrucciones Directas para Antigravity

```bash
# Tareas de ejecución para Antigravity:
1. Reemplazar la plantilla actual por una estructura minimalista en Astro / Hugo / Tailwind.
2. Actualizar el archivo de configuración (config.toml / site.config) con los nuevos metadatos y biografía de Ramiro García Poggi.
3. Crear las páginas estáticas principales: /about, /projects, /teaching, /blog.
4. Poblar la sección de proyectos con los campos: Título, Categoría, Descripción, Stack Tecnológico y Enlaces.
5. Limpiar el blog de entradas de prueba y preparar plantillas Markdown para publicaciones futuras.
6. Validar que la compilación y despliegue automatizado vía GitHub Actions funcione correctamente en niunmango.github.io.
```
