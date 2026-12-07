# Portafolio Web – Alicia Noemi Yachi Bada

Portafolio personal construido con **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** y **Framer Motion**.

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

## Qué personalizar antes de publicar

1. **`data/profile.ts`**: reemplaza `TU-USUARIO` en GitHub y `TU-URL` en LinkedIn.
2. **`public/`**:
   - Copia tu foto profesional como `public/foto.jpg`.
   - Copia tu currículum en PDF como `public/CV_Alicia_Yachi.pdf`.
   - Guarda capturas de tus proyectos en `public/projects/` y activa la propiedad `image` en `data/projects.ts`.
3. **`data/projects.ts`**: actualiza los enlaces `demoUrl` y `githubUrl` de cada proyecto.

## Despliegue en Vercel

1. Sube este proyecto a un repositorio en tu GitHub.
2. Ingresa a [vercel.com](https://vercel.com), haz clic en **Add New Project** e importa tu repositorio.
3. Haz clic en **Deploy** (Vercel detecta Next.js automáticamente).
