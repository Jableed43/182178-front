
**Curso Inicial Front-End**

**TRABAJO PRÁCTICO INTERMEDIO: MAQUETACIÓN PROFESIONAL** 

Módulo 1: Arquitectura y Maquetación Moderna (HTML y CSS)

## **🎯 El Desafío**

Ha llegado el momento de demostrar tus habilidades. Tu objetivo es construir un sitio web completo desde cero, aplicando todos los conceptos arquitectónicos y visuales que hemos aprendido en el Módulo 1 ([**HTML**](https://developer.mozilla.org/es/docs/Web/HTML) Semántico, Box Model, [**Flexbox**](https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox) y Diseño Responsivo). 

Puedes elegir entre desarrollar el **proyecto final** que seguirás mejorando durante el resto de la diplomatura (¡Opción recomendada\!) o crear un proyecto temático exclusivo para esta entrega.

## **📂 Arquitectura del Proyecto**

Los profesionales mantienen su código ordenado. Tu proyecto debe respetar la siguiente estructura de carpetas y archivos:

| /tu-proyecto │ ├── /assets           \# Carpeta principal para recursos estáticos │   └── /img          \# Todas las imágenes, iconos SVG y logos │ ├── /css              \# Hojas de estilo │   └── styles.css    \# Archivo CSS global │ ├── index.html        \# Página principal (Home) ├── productos.html    \# (Opcional si es multipágina) ├── galeria.html      \# (Opcional si es multipágina) └── contacto.html     \# (Opcional si es multipágina) |
| :---- |

**💡 TIP**   
**Single Page vs Multi Page:** Puedes hacer tu sitio en formato *One-Page* (todo el contenido en el index.html dividido por \<section\>) o en formato *Multi-Page* (varios archivos .html conectados entre sí mediante una barra de navegación).

## **📋 Requerimientos Técnicos Obligatorios**

Tu sitio web debe estar compuesto por un **Header** (con menú de navegación), un **Main** (que contenga las 4 secciones descritas abajo) y un **Footer**.

### **1\. Sección Hero (Inicio) 🦸‍♂️**

> * **Propósito:** Es la primera impresión del usuario al entrar a tu sitio.

> * **Visual:** Debe contener una imagen de fondo o destacada que ocupe gran parte de la pantalla (al menos 80% de ancho).

> * **Semántica:** Debe incluir el único \<h1\> de tu página con el nombre de tu marca o proyecto.

> * **Llamado a la Acción (CTA):** Debe incluir un botón o enlace llamativo.

### **2\. Sección de Tarjetas (Cards) 🃏**

> * **Propósito:** Ideal para mostrar servicios, productos o miembros del equipo.

> * **Estructura:** Debes maquetar al menos **2 tarjetas (Cards)**.

> * **Contenido por tarjeta:** Una imagen ilustrativa, un título (\<h3\>), un párrafo descriptivo y un botón de acción.

> * **Layout:** Usa [**Flexbox**](https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox) para que ambas tarjetas se alineen correctamente.

### **3\. Sección de Galería 🏗️**

> * **Propósito:** Una muestra visual de tu trabajo o productos.

> * **Estructura:** Debes presentar un mínimo de **8 imágenes**.

> * **Layout:** Utiliza [**Flexbox**](https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox) para crear una disposición armónica (como un mosaico) donde las imágenes se envuelvan (flex-wrap) automáticamente según el tamaño de la pantalla.

### **4\. Sección de Contacto (Formulario) ✉️**

> * **Propósito:** Interacción directa con el usuario final.

> * **Estructura:** Debe contener un formulario funcional (\<form\>) estructurado semánticamente usando \<label\> y \<input\>.

> * **Campos Obligatorios (Mínimo 6):**

> * Nombre (Texto).

> * Email (Correo).

> * Teléfono (Numérico).

> * Comentarios (\<textarea\>).

> * Menú desplegable (\<select\>) con al menos 3 opciones (Ej: "Motivo de contacto").

> * Selección única (\<input type="radio"\>) o múltiple (checkbox).

> * **Controles:** Botones de "Enviar" (submit) y "Limpiar" (reset).

## **🎨 Requerimientos de Diseño y UX**

> * **Tipografía:** Debes integrar al menos una fuente externa utilizando **Google Fonts**.

> * **Iconografía:** Incluye al menos 2 íconos profesionales (usando FontAwesome, [**Bootstrap**](https://getbootstrap.com/docs/) Icons, o SVGs propios).

> * **Herramientas:** Todo el layout principal debe construirse usando [**Flexbox**](https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox). 

**🚫 WARNING**   
**Puro [CSS](https://developer.mozilla.org/es/docs/Web/CSS):** Para este trabajo práctico se evaluará tu dominio nativo. **No está permitido** estructurar toda la página con frameworks como [**Bootstrap**](https://getbootstrap.com/docs/) o Tailwind, aunque se permite el uso de 1 componente aislado si deseas experimentar.

## **🌟 Bonus (Opcional pero Recomendado)**

Si quieres llevar tu proyecto al siguiente nivel y sumar puntos extra, implementa: \- **Responsive Design (Mobile First):** Haz que tu sitio no se rompa en celulares. Adaptalo usando Media Queries (@media) para que se vea perfecto en pantallas móviles (aprox. 360px) y se reacomode para pantallas de escritorio (aprox. 1024px). Evita que aparezcan barras de scroll horizontal (overflow).

## **✅ Criterios de Aceptación (Rúbrica)**

El profesor evaluará tu entrega basándose en los siguientes puntos: 1\. **Semántica [HTML](https://developer.mozilla.org/es/docs/Web/HTML):** Uso correcto de \<header\>, \<nav\>, \<main\>, \<section\>, \<footer\> y que los \<form\> tengan sus labels asociados. 2\. **Navegación Intacta:** Todos los enlaces (\<a\>) deben funcionar y no llevar a rutas rotas. 3\. **Código Limpio:** El código debe estar correctamente indentado y organizado, con comentarios explicando secciones clave del [**CSS**](https://developer.mozilla.org/es/docs/Web/CSS).

## **📦 Instrucciones de Entrega**

Tu trabajo no está terminado hasta que está publicado en internet.

> 1. **Control de Versiones:** Sube todo tu código a un repositorio público en [**GitHub**](https://docs.github.com/es).

> 2. **Despliegue (Deploy):** Publica tu página de forma gratuita utilizando [**GitHub**](https://docs.github.com/es) **Pages**, o cualquier hosting que desees.

> 3. **Envío:** Entrega ambos links (el del Repositorio y el de la Web en vivo) a través de la plataforma de la UTN. ¡Mucho éxito\! 🚀

### 

### **Documentación Oficial (Referencias)**

> * **Bootstrap:** [https://getbootstrap.com/docs/](https://getbootstrap.com/docs/)

> * **CSS:** [https://developer.mozilla.org/es/docs/Web/CSS](https://developer.mozilla.org/es/docs/Web/CSS)

> * **Flexbox:** [https://developer.mozilla.org/es/docs/Web/CSS/CSS\_flexible\_box\_layout/Basic\_concepts\_of\_flexbox](https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox)

> * **GitHub:** [https://docs.github.com/es](https://docs.github.com/es)

> * **HTML:** [https://developer.mozilla.org/es/docs/Web/HTML](https://developer.mozilla.org/es/docs/Web/HTML)
