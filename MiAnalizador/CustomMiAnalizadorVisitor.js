import MiAnalizadorVisitor from './generated/MiAnalizadorVisitor.js';

export default class CustomMiAnalizadorVisitor extends MiAnalizadorVisitor {
  
  // programa: instrucciones EOF;
  visitPrograma(ctx) {
    return this.visit(ctx.instrucciones());
  }

  // instrucciones: instruccion+;
  visitInstrucciones(ctx) {
    // Como es '+', ctx.instruccion() devuelve un Array con todas las instrucciones
    return ctx.instruccion().map(i => this.visit(i)).join('\n');
  }

  // instruccion: bucle;
  visitInstruccion(ctx) {
    return this.visit(ctx.bucle());
  }

  // bucle: DO LBRACE sentencia RBRACE WHILE LPAREN condicion RPAREN SEMI;
  visitBucle(ctx) {
    const sentencia = this.visit(ctx.sentencia());
    const condicion = this.visit(ctx.condicion());
    return `do {\n${sentencia}\n} while (${condicion});`;
  }

  // sentencia: salida+ terminar? | terminar;
  visitSentencia(ctx) {
    let lineas = [];

    // Si la regla contiene salidas (salida+)
    if (ctx.salida() && ctx.salida().length > 0) {
      const salidasTraducidas = ctx.salida().map(s => this.visit(s));
      lineas.push(...salidasTraducidas);
    }

    // Si la regla contiene un terminar (terminar?)
    if (ctx.terminar()) {
      lineas.push(this.visit(ctx.terminar()));
    }

    return lineas.join('\n');
  }

  // salida: PUTS LPAREN cadena RPAREN SEMI;
  visitSalida(ctx) {
    const cadena = this.visit(ctx.cadena());
    return `console.log(${cadena});`;
  }

  // terminar: BREAK SEMI;
  visitTerminar(ctx) {
    return 'break;';
  }

  // condicion: CERO | UNO;
  visitCondicion(ctx) {
    return ctx.getText(); 
  }

  // cadena: COMILLA caracteres COMILLA;
  visitCadena(ctx) {
    return ctx.getText(); 
  }
} 