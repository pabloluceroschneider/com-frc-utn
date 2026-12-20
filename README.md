# Heurísticas de COM, UTN-FRC

🚀 Deploy: https://pabloluceroschneider.github.io/com-frc-utn/#/

💻 Desarrollado por [Pablo Schneider](https://www.linkedin.com/in/pabloschneider/)

### Stack

- [Docsify](https://docsify.js.org/#/configuration)

Plugins

- [Docsify LaTex](https://scruel.github.io/docsify-latex/#/)
- [Docsify Pagination](https://github.com/imyelo/docsify-pagination)
- [Docsify Sidebar Collapse](https://github.com/iPeng6/docsify-sidebar-collapse#readme)

Documentation

- [Simbols](https://www.bearnok.com/grva/it/knowledge/software/mathjax)

### Estadísticas de visitas

Las estadísticas se consultan en el [panel de GoatCounter](https://com-frc-utn.goatcounter.com/).

El contador registra la portada y los cambios de ejercicio en GitHub Pages. Ignora el desarrollo local y los saltos entre títulos de una misma página.

### Likes y dislikes por ejercicio

El plugin `feedbackEjercicio` agrega la pregunta «¿Te sirvió?» al final de cada ejercicio con ruta `heuristica-N/N-M`. No hace falta modificar los Markdown.

En GitHub Pages se registran eventos como `feedback/heuristica-2/2-1/like` y `feedback/heuristica-2/2-1/dislike`. Los totales públicos pueden demorar en actualizarse. Cada botón muestra su total a partir del primer voto. Cada navegador recuerda la elección por ejercicio en `localStorage`.

En desarrollo los votos son simulados. Después de votar, usá «Reiniciar» para volver a probar ese ejercicio.

#### Comandos para levantar el proyecto

```bash
npm run dev
```

#### Enunciados de las heurísticas

Cada ejercicio empieza con `<com-enunciado>`. Dejá una línea en blanco después de la apertura, entre la consigna, los incisos y las figuras, y antes y después del cierre para que Docsify procese el Markdown. La numeración se mantiene en el índice y en el nombre del archivo.

```md
<com-enunciado>

Una fuente emite símbolos equiprobables.

a) Calcule la información por símbolo.

b) Determine la tasa de información.

</com-enunciado>

Acá empieza la resolución.
```

Cuando solo se dispone de la resolución, usá `<com-enunciado reconstruido>` como en la heurística 8.

#### Correspondencia con las guías de la cátedra

Se conservan los números de los ejercicios ya publicados. Estas equivalencias permiten ubicar las incorporaciones y las consignas agrupadas.

| Guía | Ejercicio del PDF | Ejercicio del sitio |
| --- | --- | --- |
| IV (2026) | 20 y 21 | 4.20 y 4.21 |
| V (2025) | 4 y 5 | 5.4 |
| V (2025) | 9, señal con banda de 100 Hz | 5.22 |
| VI (2026) | 2 a 5 | 6.12 a 6.15 |
| VI (2026) | 6 a 15 | 6.2 a 6.11 |
| VII (2026) | 15, módem de 14 400 bps | 7.7 |
