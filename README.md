# Portafolio · Martín Torres

Sitio estático (HTML, CSS y JS sin dependencias) con estilo glassmorphism, listo para GitHub Pages.

## Estructura

```
index.html      Contenido del sitio (proyectos, habilidades, contacto)
css/styles.css  Estilos
js/main.js      Menú móvil y filtro de proyectos
img/            Capturas de los proyectos
```

## Publicarlo en GitHub Pages

1. En GitHub, crea un repositorio público llamado **torres-martin.github.io** (tu usuario + `.github.io`).
2. Sube `index.html`, `README.md` y las carpetas `css`, `js` e `img` a la raíz del repo.
3. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En uno o dos minutos el sitio queda en `https://torres-martin.github.io`.

Si prefieres otro nombre de repo (por ejemplo `portafolio`), el sitio queda en `https://torres-martin.github.io/portafolio`.

## Pendientes

- [ ] Agregar capturas (ver abajo).

## Agregar una captura

1. Guarda la imagen en `img/`, por ejemplo `img/pxe.png` (de preferencia 1280×720, en PNG o WebP).
2. En la tarjeta del proyecto, reemplaza el bloque:

```html
<div class="shot"><svg ...><use href="#i-image"/></svg>Captura pendiente</div>
```

por:

```html
<img class="shot" src="img/pxe.png" alt="Cliente sin disco arrancando Tiny Core Linux por PXE">
```

## Agregar un proyecto nuevo

Copia un bloque `<article class="card glass" ...>` completo y cambia el texto. El atributo `data-tags` decide en qué filtros aparece: `universidad`, `freelance`, `automatizacion`, `web`, `movil`, `infra` (separados por espacio).

## Capturas que conviene tomar antes de borrar las máquinas virtuales

- **PXE:** el cliente arrancando por red, el ámbito DHCP con las opciones 066/067 y la carpeta `/srv/tftp`.
- **Ubuntu con Docker:** `docker ps`, dotProject funcionando y la pantalla de doble autenticación.
- **Windows Server:** el Administrador del servidor con los roles AD DS y DHCP.
