# Curso de Computación: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- `lecciones.js` tiene las lecciones y prácticas; `ruta.js`, el calendario de 2027 con los objetivos de CompTIA; `labs.js`, las prácticas en pantalla; `curso.js` lo muestra todo.
- La ruta es una sola para todos: no uses el curso del colegio. Los tiempos y las fechas son una sugerencia y nada se bloquea (decisión del 👨).
- Agrega lecciones, prácticas y preguntas solo al final. El número de la lección (`c5`), de la práctica (`p2`) y la posición de la pregunta (`c5:0`) son nombres del avance: si los cambias, se pierde.
- Cada semana son 3 lecciones y 1 práctica. Cada lección lleva 4 palabras clave en español e inglés, 3 explicaciones, pasos de verdad, un error común, un `lab` y 5 preguntas.
- En las preguntas, la correcta va primero y solo una puede ser válida. Que no sea siempre la más larga.
- Los objetivos de Core 1 y Core 2 deben estar todos en `ruta.js`. Antes de escribir una etapa, vuelve a leer los objetivos oficiales y la fecha de retiro del examen.
- Escribe preguntas propias. Nunca copies preguntas reales del examen ni uses "brain dumps".
- Seguridad: la fuente de poder no se abre nunca. Abrir un equipo, instalar, entrar al router o cambiar cuentas se hace con el 👨. Los temas de ataques se enseñan para defenderse, sin pasos para atacar.
- Si un paso nombra un menú de Windows, compruébalo en Windows 11 en español.
- Si cambias una lección, revisa la hoja impresa en carta y A4: explicación, preguntas y respuestas, una página cada una.
- El avance vive en `public.progress` con `course = "computacion"`, y en `localStorage` con el prefijo `computacion:`. Lo guarda `comun/v1/avance.js`: aquí solo se lee.
- La zona de padres de la página principal muestra "de 30 lecciones" y "de 10 prácticas": si agregas, cámbialo allí.
- Las preguntas son públicas: sirven para practicar, no para certificados.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
