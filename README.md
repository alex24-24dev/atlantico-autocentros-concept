# Atlántico Autocentros — logo pack para Codex / Next.js

Pack de logotipos preparado para el proyecto de rediseño de Atlántico Autocentros.

## Contenido

- `public/images/brand/atlantico-logo-primary.png`: logotipo principal con fondo transparente, tamaño `246x75`.
- `public/images/brand/atlantico-logo-white.png`: versión para fondos oscuros con fondo transparente, tamaño `246x75`.
- `public/images/brand/atlantico-logo-mark.png`: símbolo rojo sin texto con fondo transparente, tamaño `183x75`.
- `public/images/brand/atlantico-logo-header-220w.png`: versión optimizada para header.
- `public/images/brand/atlantico-logo-mobile-180w.png`: versión optimizada para header móvil.
- `public/images/logo.svg` y `public/images/logo.png`: rutas rápidas para usar en el proyecto.
- `public/favicon.ico`, `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/apple-touch-icon.png`: favicon e iconos de app.

El fondo de los PNG, WebP y SVG wrapper es transparente. Se ha eliminado el fondo blanco de la imagen original.

## Cómo usarlo en Next.js

Descomprime el ZIP en la raíz del proyecto para que la carpeta `public` quede junto a `app`, `components` y `package.json`.

Ejemplo para el header:

```tsx
import Image from "next/image";

export function HeaderLogo() {
  return (
    <Image
      src="/images/brand/atlantico-logo-primary.png"
      alt="Atlántico Autocentros"
      width=246
      height=75
      priority
      className="h-10 w-auto md:h-12"
    />
  );
}
```

Para fondos oscuros:

```tsx
<Image
  src="/images/brand/atlantico-logo-white.png"
  alt="Atlántico Autocentros"
  width=246
  height=75
  className="h-10 w-auto"
/>
```

## Recomendación de diseño

- En headers blancos o claros, usa `atlantico-logo-primary.png`.
- En hero o footer oscuro, usa `atlantico-logo-white.png`.
- Para favicon, loader, elemento decorativo o mobile sticky CTA, usa `atlantico-logo-mark.png`.

## Prompt para Codex

```text
Descomprime el logo pack en la raíz del proyecto Next.js. Usa los logotipos de public/images/brand:
- header claro: /images/brand/atlantico-logo-primary.png
- secciones oscuras: /images/brand/atlantico-logo-white.png
- favicon/mark/decoración: /images/brand/atlantico-logo-mark.png

Sustituye todos los logotipos placeholder por estos archivos. Mantén alt="Atlántico Autocentros". En Next Image, usa los width/height correctos del README. No estires el logotipo por encima de su calidad original; para el header usa className="h-10 w-auto md:h-12".
```
