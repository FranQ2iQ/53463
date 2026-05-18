// Generated from c:/TareaAnalizador/MiAnalizador/MiAnalizador.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link MiAnalizadorParser}.
 */
public interface MiAnalizadorListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#programa}.
	 * @param ctx the parse tree
	 */
	void enterPrograma(MiAnalizadorParser.ProgramaContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#programa}.
	 * @param ctx the parse tree
	 */
	void exitPrograma(MiAnalizadorParser.ProgramaContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#instrucciones}.
	 * @param ctx the parse tree
	 */
	void enterInstrucciones(MiAnalizadorParser.InstruccionesContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#instrucciones}.
	 * @param ctx the parse tree
	 */
	void exitInstrucciones(MiAnalizadorParser.InstruccionesContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#instruccion}.
	 * @param ctx the parse tree
	 */
	void enterInstruccion(MiAnalizadorParser.InstruccionContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#instruccion}.
	 * @param ctx the parse tree
	 */
	void exitInstruccion(MiAnalizadorParser.InstruccionContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#bucle}.
	 * @param ctx the parse tree
	 */
	void enterBucle(MiAnalizadorParser.BucleContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#bucle}.
	 * @param ctx the parse tree
	 */
	void exitBucle(MiAnalizadorParser.BucleContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#sentencia}.
	 * @param ctx the parse tree
	 */
	void enterSentencia(MiAnalizadorParser.SentenciaContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#sentencia}.
	 * @param ctx the parse tree
	 */
	void exitSentencia(MiAnalizadorParser.SentenciaContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#salida}.
	 * @param ctx the parse tree
	 */
	void enterSalida(MiAnalizadorParser.SalidaContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#salida}.
	 * @param ctx the parse tree
	 */
	void exitSalida(MiAnalizadorParser.SalidaContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#terminar}.
	 * @param ctx the parse tree
	 */
	void enterTerminar(MiAnalizadorParser.TerminarContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#terminar}.
	 * @param ctx the parse tree
	 */
	void exitTerminar(MiAnalizadorParser.TerminarContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#condicion}.
	 * @param ctx the parse tree
	 */
	void enterCondicion(MiAnalizadorParser.CondicionContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#condicion}.
	 * @param ctx the parse tree
	 */
	void exitCondicion(MiAnalizadorParser.CondicionContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#cadena}.
	 * @param ctx the parse tree
	 */
	void enterCadena(MiAnalizadorParser.CadenaContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#cadena}.
	 * @param ctx the parse tree
	 */
	void exitCadena(MiAnalizadorParser.CadenaContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#caracteres}.
	 * @param ctx the parse tree
	 */
	void enterCaracteres(MiAnalizadorParser.CaracteresContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#caracteres}.
	 * @param ctx the parse tree
	 */
	void exitCaracteres(MiAnalizadorParser.CaracteresContext ctx);
	/**
	 * Enter a parse tree produced by {@link MiAnalizadorParser#caracter}.
	 * @param ctx the parse tree
	 */
	void enterCaracter(MiAnalizadorParser.CaracterContext ctx);
	/**
	 * Exit a parse tree produced by {@link MiAnalizadorParser#caracter}.
	 * @param ctx the parse tree
	 */
	void exitCaracter(MiAnalizadorParser.CaracterContext ctx);
}