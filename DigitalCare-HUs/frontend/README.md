# Elderly · Landing Page (Angular 17)

Landing page de "Elderly" (servicio de cuidado de adultos mayores), construida con **Angular 17** usando componentes *standalone*. Imágenes locales en `src/assets`.

## Abrir en WebStorm

1. Descomprime el `.zip`.
2. En WebStorm: **File → Open** y selecciona la carpeta `elderly-angular`.
3. En la terminal integrada instala dependencias:

```bash
npm install
```

4. Levanta el servidor de desarrollo:

```bash
ng serve
# o
npm start
```

5. Abre `http://localhost:4200`.

> Si no tienes el CLI global, también funciona con `npx ng serve`.

## Scripts

- `ng serve` / `npm start` — servidor de desarrollo (puerto 4200)
- `ng build` — build de producción en `dist/`
- `npm run watch` — build en modo watch

## Estructura

```
elderly-angular/
├─ angular.json
├─ package.json
├─ tsconfig.json
├─ tsconfig.app.json
└─ src/
   ├─ index.html
   ├─ main.ts
   ├─ styles.css
   ├─ assets/            (SVG placeholders: hero, services, care1-3, favicon)
   └─ app/
      ├─ app.component.ts
      └─ components/
         ├─ navbar.component.ts
         ├─ hero.component.ts
         ├─ steps.component.ts
         ├─ services.component.ts
         └─ footer.component.ts
```

## Secciones (según el mockup)

1. **Navbar** morado con menús desplegables (Inicio, Servicios, Plataforma, Recursos, Nosotros, Contacto) + botón *Iniciar sesión*.
2. **Hero** con barra de búsqueda, la frase en cita y CTA.
3. **3 pasos**: Contacta · Conoce · Activa.
4. **Servicios Elderly**: tarjetas Monitoreo / Visitas / Plataforma con imagen circular y listado.
5. **Footer** con datos de contacto.

> Requiere Node.js 18.13+ (recomendado 20 LTS).
