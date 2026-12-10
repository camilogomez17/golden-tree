# Golden Tree

Sitio en español de Golden Tree. Usa Next.js con App Router y TypeScript.

```sh
npm ci
npm run dev
```

Abre http://localhost:3000. La ruta `/galeria` muestra las fotos del local.

El contenido de compras y servicios se edita en `app/data/site.ts`.
La selección de fotos del carrusel y los textos alternativos se editan en
`app/data/gallery.ts`.

Para verificar cambios, ejecuta `npm run lint`, `npx tsc --noEmit` y
`npm run build`.
