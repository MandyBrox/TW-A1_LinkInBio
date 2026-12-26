# Perfil Link in Bio

## Descripción

Página de perfil personal tipo Link in Bio de las redes sociales, hecho como trabajo de clase.

El objetivo del proyecto es reunir en una única página los principales enlaces a sus redes sociales, creaciones y formas de contacto, mediante una interfaz sencilla, visual y adaptable a dispositivos móviles.

## Tecnologías utilizadas

- **Angular:** desarrollo de la aplicación mediante componentes standalone.
- **TypeScript:** gestión de datos y lógica de los componentes.
- **Tailwind CSS 4:** diseño y estilos mediante clases de utilidad.
- **Font Awesome:** iconos de redes sociales.

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/MandyBrox/TW-A1_LinkInBio
   ```

2. Entrar en la carpeta del proyecto:

   ```bash
   cd TW-A1_LinkInBio
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   ng serve
   ```

5. Abrir el navegador en:

   ```text
   http://localhost:4200/
   ```

## Estructura de componentes

La aplicación está organizada en cuatro componentes principales, además del componente raíz:

- **App:** componente principal que carga el perfil.
- **Perfil:** contiene la información del usuario, la fotografía, la biografía, los iconos de redes sociales y el proyecto destacado. También gestiona el cambio entre temas.
- **ListaEnlaces:** recibe un array de enlaces y los muestra mediante un bucle `@for`.
- **BotonEnlace:** representa cada enlace individual. Recibe el título, la URL, el icono y el color mediante `input()`.
- **Destacado:** muestra una tarjeta con el último proyecto, su imagen, descripción y enlace.

### Organización de carpetas

```text
src/
├── app/
│   ├── components/
│   │   ├── perfil/
│   │   ├── lista-enlaces/
│   │   ├── boton-enlace/
│   │   └── destacado/
│   ├── app.ts
│   ├── app.html
│   └── app.css
├── assets/
├── styles.css
└── index.html

public/
```

## Funcionalidades

- Perfil con fotografía redonda, nombre de usuario y pequeña descripción.
- Seis enlaces principales presentados como botones.
- Generación dinámica de los botones a partir de un array mediante `@for`.
- Comunicación entre componentes mediante `input()`.
- Accesos directos a Instagram, Pinterest, YouTube y TikTok con iconos de Font Awesome.
- Tarjeta destacada para mostrar un proyecto especial.
- Botón para alternar entre tema claro y oscuro, gestionado desde Angular.
- Diseño responsive y enfoque *mobile-first* para adaptarse a diferentes tamaños de pantalla.

## Diseño

El tema claro combina colores pastel con una tarjeta blanca y textos en tonos grises. El tema oscuro utiliza fondos azulados y textos claros para facilitar la lectura.

Se ha dado especial importancia a la visualización en dispositivos móviles, utilizando una distribución centrada, botones amplios y espacios adaptables.

## Origen del código y recursos utilizados

El proyecto se ha desarrollado como ejercicio práctico, utilizando Angular CLI para la creación inicial de la aplicación y sus componentes.

Se ha utilizado **ChatGPT (OpenAI)** como herramienta de apoyo durante el desarrollo para:

- Resolver dudas sobre Angular, TypeScript y Tailwind CSS.
- Comprender la estructura y comunicación entre componentes.
- Generar y adaptar fragmentos de código para determinadas funcionalidades y estilos.
- Detectar y solucionar errores durante la implementación.
- Recibir explicaciones sobre el funcionamiento del código.

Los fragmentos generados con ayuda de esta herramienta se han revisado, adaptado e integrado en el proyecto. No se ha utilizado una plantilla completa de terceros.

También se han utilizado los paquetes oficiales de Font Awesome para incorporar los iconos de redes sociales.

El código se ha trabajado de forma progresiva con el objetivo de comprender su funcionamiento y poder explicar las decisiones tomadas durante el desarrollo.
