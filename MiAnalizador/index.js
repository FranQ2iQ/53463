import MiAnalizadorLexer from "./generated/MiAnalizadorLexer.js";
import MiAnalizadorParser from "./generated/MiAnalizadorParser.js";
import CustomMiAnalizadorVisitor from "./CustomMiAnalizadorVisitor.js";
import antlr4, { CharStreams, CommonTokenStream } from "antlr4";
import readline from 'readline';
import fs from 'fs';

async function main() {
    let input;

    try {
        input = fs.readFileSync('input.txt', 'utf8');
    } catch (err) {
        
        input = await leerCadena(); 
        console.log(input);
    }

    let inputStream = CharStreams.fromString(input);
    let lexer = new MiAnalizadorLexer(inputStream);    
    
    "Validar errores léxicos"
    lexer.removeErrorListeners();
    lexer.addErrorListener({
        syntaxError(recognizer, offendingSymbol, line, column, msg) {
            console.error(`Error léxico en línea ${line}, columna ${column}: ${msg}`);
        }
    });

    console.log("Verificando tokens generados por el lexer...");
    const tokens = lexer.getAllTokens();
    if (tokens.length === 0) {
        console.error("No se generaron tokens. Verifica la entrada y la gramática.");
        return;
    }

    console.log("\nTabla de Tokens y Lexemas:");
    console.log("--------------------------------------------------");
    console.log("| Lexema         | Token                         |");
    console.log("--------------------------------------------------");

    for (let token of tokens) {
        // Obtener el nombre simbólico del token
        const tokenType = MiAnalizadorLexer.symbolicNames[token.type] || `UNKNOWN (${token.type})`;
        const lexema = token.text; // Obtener el lexema (texto del token)
        console.log(`| ${lexema.padEnd(14)} | ${tokenType.padEnd(30)}|`);
    }
    console.log("--------------------------------------------------"); 

    inputStream = CharStreams.fromString(input);
    lexer = new MiAnalizadorLexer(inputStream);


    let tokenStream = new CommonTokenStream(lexer);
    let parser = new MiAnalizadorParser(tokenStream);

    
    let tree = parser.programa();  
    if (parser.syntaxErrorsCount > 0) {
        console.error("\nSe encontraron errores de sintáxis en el código.");
    } else {
        console.log("\nCódigo válido.");
        const cadena_tree = tree.toStringTree(parser.ruleNames);
        console.log(`\nÁrbol de derivación:\n ${cadena_tree}`);


        const visitor = new CustomMiAnalizadorVisitor();
        const codigo_traducido = visitor.visit(tree);

        console.log("\nTraducción a JavaScript:\n\n" + codigo_traducido);        

        
        try {        
            console.log("\n--- Inicio de la Ejecución ---");
            
            eval(codigo_traducido); 
            console.log("--- Fin de la Ejecución Exitosa ---");       
        } catch (err) {
            console.error("\nError al ejecutar el código traducido: ", err.message);
        }
    }
}

function leerCadena() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise(resolve => {
        rl.question("Ingrese una cadena: ", (answer) => {
            rl.close();
            resolve(answer);
        });
    });
}

main();
