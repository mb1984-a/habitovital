# HabitoVital

Aplicación web interactiva para registrar y seguir hábitos diarios, con una frase motivacional diaria obtenida desde una API externa.

![Logotipo de HabitoVital](assets/logo.svg)

## 1. Planificación del proyecto

| Requisito | Descripción |
|---|---|
| **Temática** | Gestor de hábitos personales: alta, búsqueda, seguimiento y eliminación de hábitos. |
| **Objetivo** | Permitir al usuario registrar hábitos, buscarlos, marcarlos como completados y ver su progreso. Mostrar una frase motivacional para animar a seguir. |
| **Target** | Personas de 18 a 40 años que quieren mejorar su rutina diaria. |
| **Alcance** | Global. Aplicación web accesible desde cualquier lugar. |
| **Nombre del sitio** | HabitoVital |
| **Logo del sitio** | assets/logo.svg |
| **Paleta de colores** | Primario: Teal `#009688`. Secundario: Amber `#FFC107`. |
| **API externa** | DummyJSON (frases aleatorias). URL: `https://dummyjson.com/quotes/random` |
| **Tipografía principal** | Montserrat. H1: 2rem, H2: 1.5rem, H3: 1.125rem. |
| **Tipografía secundaria** | Open Sans. Párrafos: 1rem (16px). |
| **Repositorio GitHub** | https://github.com/mb1984-a/habitovital |
| **Despliegue Vercel** | https://habitovital.vercel.app/ |

### Bocetos

- Boceto móvil (Mobile-First): `assets/boceto-mobile.jpg`
- Boceto escritorio: `assets/boceto-escritorio.jpg`

## 2. Descripción del funcionamiento

La página se organiza en cabecera con navegación, un bloque principal con el formulario de alta, el buscador y la lista de hábitos, y un pie de página. En escritorio, el contenido se reparte en dos columnas.

### Secciones e interacciones

- **Cabecera y navegación:** muestra el logotipo y los enlaces a las secciones. La sección activa aparece resaltada. !assets/capturas/cabecera.png
- **Formulario de alta:** permite añadir un hábito con nombre y categoría (menú desplegable). Valida los campos en tiempo real y no acepta hábitos vacíos. [CS02]
- **Buscador:** filtra la lista de hábitos mientras se escribe, sin recargar la página. [CS03]
- **Lista de hábitos:** cada hábito puede marcarse como completado o eliminarse. [CS04]
- **Panel de progreso:** muestra el número de hábitos completados sobre el total. [CS05]
- **Frase motivacional:** se carga desde la API. Mientras espera la respuesta aparece un mensaje de carga y, si falla la conexión, un aviso de error. [CS06]
- **Colapsar panel:** un botón permite plegar y desplegar el panel de progreso. [CS07]
- **Modo oscuro:** un conmutador cambia el tema claro/oscuro y recuerda la elección. [CS08]
- **Vista móvil:** capturas en un ancho de pantalla pequeño. [CS09]
- **Vista escritorio:** capturas en un ancho de pantalla grande. [CS10]

## 3. Tecnologías

- HTML5 semántico
- CSS3 con Grid, Flexbox y variables CSS (`:root`)
- JavaScript Vanilla (fetch con async/await y try...catch)
- Git y GitHub para el control de versiones
- Vercel para el despliegue continuo

## 4. Estructura del proyecto

```
habitovital/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── logo.svg
    ├── boceto-mobile.jpg
    └── boceto-escritorio.jpg
```

## 5. Ejecución en local

Abre `index.html` en el navegador. No necesita instalación ni dependencias.

## 6. Declaración transparente de IA

Para este proyecto he utilizado [herramientas de IA, por ejemplo: Claude]. Las he usado para: [tareas concretas, por ejemplo: proponer el logotipo, resolver dudas sobre la configuración de Git y revisar el código de la llamada a la API]. El código y las decisiones de diseño son mías y las he revisado y comprendido antes de entregarlas.