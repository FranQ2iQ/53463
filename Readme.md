Este Analizador te permitira:
-Generar el árbol de derivación.
-Detectar errores léxicos y sintácticos con la gramática asignada.
-Generar la tabla de Tokens del código en cuestión.
-Traducir de una forma básica el código de ANTLR4 a JavaScript.

Pasos para ejecutar un ejemplo:
1) Una vez clonado el proyecto se debe abrir en VS las pestañas de "input.txt", "MiAnalizador.g4", "index.js" y "CustomMiAnalizadorVisitor.js"
2) Luego se deberá selecionar el archivo "input.txt" de las ventanas, y pegar el ejemplo que se desea ejecutar.
3) Se debe presionar F5 en dicha ventana y se mostrará el árbol de derivación.
4) Luego se debe selecionar la "terminal" en la parte inferior del VS (Al lado de "consola de depuración").
5) Una vez allí se debe escribir en la línea de comando "npm start", y se mostrará tanto la tabla de tokens como la traducción en forma de interprete básico de JavaScript.