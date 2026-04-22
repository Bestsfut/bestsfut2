# BestsFut World Cup 2026

Web estatica para vender camisetas del Mundial 2026.

## Archivos

- `index.html`
- `styles.css`
- `script.js`

## Funciones incluidas

- Catalogo con las 48 selecciones clasificadas al Mundial 2026
- Busqueda por nombre
- Filtros por confederacion y debutantes
- Carrito funcional
- Ficha de producto con descripcion, galeria, tallas y personalizacion
- Guardado del carrito con `localStorage`
- Formulario de pedido con validacion
- Resumen del pedido
- Confirmacion por WhatsApp
- Simulacion de envio por email mediante `mailto:`

## Como usar

1. Abre `index.html` en el navegador.
2. Pulsa `Ver producto` si quieres elegir talla o personalizar nombre y numero.
3. Anade productos al carrito.
4. Completa el formulario.
5. Pulsa `Enviar pedido`.
6. Revisa el resumen.
7. Confirma por WhatsApp o prepara el email.

## Como ponerla online

### Opcion 1: Netlify

1. Crea una cuenta en Netlify.
2. Arrastra la carpeta `Web` al panel de Netlify.
3. Netlify publicara la web automaticamente.

### Opcion 2: GitHub Pages

1. Sube los archivos a un repositorio.
2. Activa GitHub Pages en `Settings > Pages`.
3. Selecciona la rama principal.

### Opcion 3: Hosting tradicional

1. Sube `index.html`, `styles.css` y `script.js` por FTP.
2. Colocalos dentro de `public_html` o carpeta equivalente.

## Nota

El envio por email real no se hace desde JavaScript puro por motivos de seguridad. Aqui se simula el pedido y se facilita confirmarlo por WhatsApp o abrir un `mailto:`.

El boton de WhatsApp ya apunta al numero `665297186` usando formato internacional (`34665297186`).

## Como anadir fotos reales despues

Cada producto tiene una propiedad `photos` en `script.js`.

Ahora esta vacia:

```js
photos: []
```

Cuando me envies las fotos, podre dejar algo asi:

```js
photos: [
  "images/brasil-1.jpg",
  "images/brasil-2.jpg",
  "images/brasil-3.jpg"
]
```

Y la ficha del producto mostrara esas imagenes reales en lugar de las vistas de ejemplo.
