grammar MiAnalizador;

programa
    : instrucciones EOF
    ;

instrucciones
    : instruccion+
    ;

instruccion
    : bucle
    ;

bucle
    : DO LBRACE sentencia RBRACE WHILE LPAREN condicion RPAREN SEMI
    ;

sentencia
    : salida+ terminar?
    | terminar
    ;

salida
    : PUTS LPAREN cadena RPAREN SEMI
    ;

terminar
    : BREAK SEMI
    ;

condicion
    : CERO
    | UNO
    ;

cadena
    : COMILLA caracteres COMILLA
    ;

caracteres
    : caracter+
    ;

caracter
    : LETRA
    | DIGITO
    | SIMBOLO
    ;


DO       : 'do' ;
WHILE    : 'while' ;
PUTS     : 'puts' ;
BREAK    : 'break' ;

CERO     : '0' ;
UNO      : '1' ;

LBRACE   : '{' ;
RBRACE   : '}' ;
LPAREN   : '(' ;
RPAREN   : ')' ;
SEMI     : ';' ;
COMILLA  : '"' ;

LETRA
    : [a-zA-Z]
    ;

DIGITO
    : [0-9]
    ;

SIMBOLO
    : [.,:?!;"]
    ;

WS
    : [ \t\r\n]+ -> skip
    ;