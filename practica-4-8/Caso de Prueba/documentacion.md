# CineScope — Práctica 4.8 JavaScript y Bootstrap

## Descripción
CineScope es una página web desarrollada con **HTML5, CSS3, Bootstrap 5 y JavaScript** cuyo objetivo es practicar:

- Diseño responsive
- Manipulación del DOM
- Eventos en JavaScript
- Validación de formularios
- Uso de localStorage
- Notificaciones no intrusivas (Toast de Bootstrap)

La temática de la web está centrada en el **cine y un catálogo de películas**.

---

## Tecnologías utilizadas
- HTML5
- CSS3
- JavaScript (JS puro)
- Bootstrap 5 (CDN)
- Bootstrap Icons
- localStorage

---

## Estructura de la web
- Navbar con enlaces y menú desplegable
- Sección Hero con reloj digital y contador
- Tabla dinámica de películas
- Carrusel de imágenes
- Cards de recomendaciones
- Formulario de contacto con validaciones
- Sidebar visible solo en pantallas XL
- Sección final de tres columnas
- Footer informativo

---

## Diseño responsive
La web se adapta correctamente a distintos tamaños de pantalla:

| Tamaño | Comportamiento |
|------|---------------|
| XS / SM | Una sola columna |
| MD / LG | Dos columnas (contenido + formulario) |
| XL | Tres columnas (incluye sidebar) |

---

## Pruebas realizadas
### Responsive
## Pruebas de diseño responsive

| Caso | Tamaño de pantalla | Acción realizada | Resultado esperado | Resultado obtenido |
|-----|-------------------|------------------|--------------------|-------------------|
| R1 | XS / móvil (<576px) | Visualizar la web | Todo el contenido se muestra en una sola columna | Correcto |
| R2 | SM (≥576px) | Scroll y navegación | Navbar colapsada y contenido en una columna | Correcto |
| R3 | MD (≥768px) | Visualizar layout | Contenido en dos columnas (contenido + formulario) | Correcto |
| R4 | LG (≥992px) | Visualizar layout | Dos columnas bien alineadas | Correcto |
| R5 | XL (≥1200px) | Visualizar layout | Tres columnas, aparece sidebar lateral | Correcto |
| R6 | Cambio de tamaño | Redimensionar ventana | El layout se adapta sin romperse | Correcto |

![alt text](image.png)

![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image-3.png)

### Formulario
## Pruebas del formulario

| Caso | Campo | Datos introducidos | Resultado esperado | Resultado obtenido |
|-----|------|-------------------|--------------------|-------------------|
| F1 | Nombre | Texto válido | El campo acepta el texto | Correcto |
| F2 | Email | correo@ejemplo.com | El campo acepta el email | Correcto |
| F3 | Email | texto sin @ | El navegador marca error | Correcto |
| F4 | Contraseña | Texto | El campo oculta el contenido | Correcto |
| F5 | Select | Seleccionar opción | Se guarda la opción elegida | Correcto |
| F6 | Radio button | Seleccionar uno | Solo se marca una opción | Correcto |
| F7 | Checkbox | Marcar / desmarcar | Cambia el estado correctamente | Correcto |
| F8 | Textarea | Texto largo | El campo acepta múltiples líneas | Correcto |
| F9 | Envío | Pulsar botón Enviar | El formulario se envía | Correcto |

![alt text](image-4.png)

![alt text](image-5.png)

###  Modo oscuro y persistencia (localStorage)

| Caso | Acción | Resultado esperado | Resultado obtenido |
|----|-------|------------------|------------------|
| M1 | Pulsar botón "Modo Oscuro" | Cambia fondo y estilos | Correcto |
| M2 | Recargar página | Se mantiene el modo elegido | Correcto |
| M3 | Cambiar a "Modo Claro" | Vuelve al diseño claro | Correcto |

![alt text](image-6.png)

![alt text](image-7.png)


### Botón Limpiar formulario

| Caso | Acción | Resultado esperado | Resultado obtenido |
|----|-------|------------------|------------------|
| L1 | Pulsar botón "Limpiar" | Se borran todos los campos | Correcto |
| L2 | Pulsar botón "Limpiar" | Aparece notificación Toast | Correcto |

![alt text](image-8.png)

![alt text](image-9.png)

### Notificaciones emergentes (Toast)

| Caso | Evento | Resultado esperado | Resultado obtenido |
|----|-------|------------------|------------------|
| T1 | Limpiar formulario | Toast no intrusivo | Correcto |
| T2 | Envío correcto | Toast verde durante 4 segundos | Correcto |

![alt text](image-10.png)

![alt text](image-11.png)


### Validaciones del formulario

| Caso | Validación | Resultado esperado | Resultado obtenido |
|----|-----------|------------------|------------------|
| V1 | Nombre con números | No permite envío | Correcto |
| V2 | Checkbox sin marcar | No permite envío | Correcto |
| V3 | Todo correcto | Permite envío | Correcto |

Las validaciones se realizan mediante **JavaScript**, sin usar validaciones HTML5 adicionales.

![alt text](image-12.png)

![alt text](image-13.png)

![alt text](image-14.png)
---
### Envío correcto del formulario

| Caso | Acción | Resultado esperado | Resultado obtenido |
|----|-------|------------------|------------------|
| E1 | Envío con errores | No se envía | Correcto |
| E2 | Envío correcto | Se muestra Toast de éxito | Correcto |
| E3 | Envío correcto | Usuario se guarda en array | Correcto |

Los usuarios enviados se almacenan en un **array de objetos** y se muestran en consola usando:

```js
console.table(arrayUsuarios);

![alt text](image-15.png)

### Extras

| Caso | Acción | Resultado esperado | Resultado obtenido |
|----|-------|------------------|------------------|
| C1 | Se ve el reloj | se actualiza | Correcto |
| C2 | cuanta los clicks| Se actualiza| Correcto |
| C3 | Cambia color | Se cambia el fondo de pagina | Correcto |

![alt text](image-16.png)

![alt text](image-17.png)

![alt text](image-18.png)

## Autor
**Anthony Joel Prado Castro**  
DAM2 — Desarrollo de Interfaces  
Práctica 4.6
