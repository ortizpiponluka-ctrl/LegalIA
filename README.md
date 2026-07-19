# LegalIA S.A. — Proyecto académico interactivo

Sitio corporativo completo para una empresa LegalTech ficticia. Está construido con Next.js App Router, React, TypeScript estricto y Tailwind CSS. La estructura está preparada para desplegarse en Vercel y crecer posteriormente hacia un ecommerce o una aplicación con autenticación y datos persistentes.

## Inicio rápido

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

Para comprobar la versión de producción:

```bash
npm run build
npm start
```

## Edición centralizada

La información editable de la empresa está en un único archivo:

```text
site.config.ts
```

Desde allí puedes cambiar:

- nombre y razón social;
- logo y tarjeta social;
- colores corporativos;
- navegación y textos de cada sección;
- beneficios, categorías y servicios;
- misión, visión y valores;
- proceso de implementación;
- testimonios y preguntas frecuentes;
- contenido del cierre académico;
- información societaria y aviso legal.

Los componentes leen directamente esa configuración. Para transformar la demo en otra empresa no es necesario modificar la estructura visual.

## Estructura

```text
demo-LegalIA/
├── app/               # App Router, SEO, estilos y páginas
├── components/        # Secciones y componentes reutilizables
├── config/            # Tipos y metadatos SEO
├── hooks/             # Comportamiento reutilizable de interfaz
├── lib/               # Funciones auxiliares
├── public/            # Logo, tarjeta social e informe PDF
├── site.config.ts     # Configuración editable de toda la empresa
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## Secciones incluidas

1. Hero premium con demo interactiva del producto.
2. Beneficios y propuesta de valor.
3. Servicios filtrables por categoría.
4. Sobre la empresa, misión, visión y valores.
5. Proceso de implementación.
6. Testimonios interactivos.
7. Centro documental con informe académico descargable.
8. Preguntas frecuentes.
9. Cierre académico con el alcance de la propuesta.
10. Footer institucional sin canales comerciales.

## Alcance académico

El sitio no incluye formularios, mensajería ni llamados a contratar. Sus botones permiten recorrer el contenido o consultar el informe académico, sin transmitir ni almacenar datos.

## Despliegue en Vercel

1. Sube la carpeta a un repositorio de GitHub, GitLab o Bitbucket.
2. Importa el repositorio desde Vercel.
3. Vercel detectará Next.js automáticamente.
4. No se requieren variables de entorno para esta demo.
5. Actualiza `url` en `site.config.ts` con el dominio definitivo y vuelve a desplegar.

## Evolución hacia ecommerce

La base puede ampliarse con rutas de catálogo, carrito, pagos, autenticación, inventario y un CMS. La separación entre configuración, componentes y utilidades permite agregar esas funciones sin rehacer la interfaz pública.

## Aviso

LegalIA S.A. es una empresa ficticia creada con fines académicos. Esta demo no presta asesoría jurídica ni procesa información real.
