# OpoSAS Andalucía · TCAE (`oposas-tcae`)

Aplicación web **estática, instalable (PWA) y Offline-First** para preparar las oposiciones de **Técnico/a en Cuidados Auxiliares de Enfermería (TCAE)** del **Servicio Andaluz de Salud (SAS)**.

## Arquitectura y Privacidad
- **Alojamiento en GitHub Pages (`/oposas-tcae/`)**: Sin servidores propios, sin bases de datos remotas, sin pantallas de login.
- **Cero claves API en el repositorio**: Funciona sin IA. El módulo opcional de Tutor Gemini permite que cada usuario configure su clave personal únicamente en el almacenamiento local de su propio navegador.
- **Almacenamiento Local (`IndexedDB` + `Dexie`)**: Progreso, simulacros, mapa de calor de fallos, subrayados tricolores, tarjetas SM-2 y documentos PDF privados permanecen en tu dispositivo.
- **Copias de seguridad verificadas con `SHA-256`**: Exporta e importa todos tus datos entre ordenador, móvil y tablet.

## Cobertura Completa: Los 29 Temas Oficiales del BOJA n.º 153 (29/29 Validados)
Incluye desarrollados los **29 temas vigentes** (10 temas de Parte Común `T01`–`T10` actualizados al Decreto 189/2026, Reforma Art. 49 CE 2024 y RDL 12/2022 + 19 temas de Parte Específica `T11`–`T29`), cada uno estructurado en **6 capas didácticas**:
1. **Temario completo por epígrafes oficiales BOJA** + Subrayador Tricolor + Post-its + Creador de Flashcards + Audio-Resumen Offline + Alertas del Mapa de Calor de fallos.
2. **Resumen Exprés** de última vuelta.
3. **Radar SAS**: Preguntas recurrentes de exámenes anteriores y trampas clásicas del tribunal.
4. **Tablas Comparativas y Esquemas** de memorización rápida.
5. **Mapa Mental Interactivo** desplegable por ramas.
6. **Visual Thinking**: 25 láminas vectoriales SVG temáticas e imprimibles.

## Entrenamiento, Simulacros y Herramientas Clínicas
- **Banco semilla integrado cubriendo los 29 temas** (252 preguntas justificadas con análisis de distractores + 60 tarjetas SM-2 + 7 supuestos clínicos por fases + 7 ejercicios de secuencia técnica, ampliables ilimitadamente mediante el Importador Universal de texto/JSON/PDF local).
- **Motor de Exámenes y Test SAS "A la Carta"**: Nota oficial SAS sobre **100 puntos** (y sobre 10), penalización configurable (`-1/4`, `-1/3`, `-1/2` o `0`), filtros por origen/formato, **Índice de Confianza** (*Seguro / Duda / Azar*) y **cuadernillo imprimible con plantilla separada al final**.
- **Laboratorio Clínico Interactivo y Simulador de Baremo Concurso-Oposición SAS**.

## Publicación en GitHub Pages
1. Sube todo el contenido de este `.zip` (incluyendo la carpeta `.github`) a tu repositorio **`oposas-tcae`**.
2. En **Settings → Pages → Build and deployment → Source**, elige **GitHub Actions**.
3. Se desplegará automáticamente en `https://<tu-usuario>.github.io/oposas-tcae/`.
