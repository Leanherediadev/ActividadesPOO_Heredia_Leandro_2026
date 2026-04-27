//Ejercicio 50
let num1 = Number(prompt("Ingrese el primer número:"));
let num2 = Number(prompt("Ingrese el segundo número:"));

if (num1 === num2) {
    console.log("Son iguales");
} else if (num1 > num2) {
    console.log("El mayor es:", num1);
} else {
    console.log("El mayor es:", num2);
}

//Ejercicio 51
let num = Number(prompt("Ingrese un número:"));
if (0 === num) {
    console.log("Es cero");
}



//Ejercicio 52
/*Inicio
↓
Leer num1, num2
↓
¿num1 > num2?
 ├─ Sí → Mostrar num1
 └─ No →
      ¿num2 > num1?
       ├─ Sí → Mostrar num2
       └─ No → Mostrar "Son iguales"
↓
Fin*/

/*
//Ejercicio 53
Inicio
↓
Leer num1, num2
↓
¿num1 > 0 Y num2 > 0? → "Ambos positivos"
¿num1 > 0 O num2 > 0? → "Uno positivo"
Sino → "Ninguno positivo"
↓
Fin


//Ejercicio 54
Inicio
↓
Leer n1, n2, n3
↓
mayor = n1
↓
¿n2 > mayor? → mayor = n2
↓
¿n3 > mayor? → mayor = n3
↓
Mostrar mayor
↓
Fin
*/

//Ejercicio 55
let numer = Number(prompt("Ingrese un número:"));
let absoluto = numer >= 0 ? numer : -numer;
console.log("Valor absoluto:", absoluto);

//Ejercicio 56 menor de dos numeros
let a = Number(prompt("Ingrese A:"));
let b = Number(prompt("Ingrese B:"));

let menor = a < b ? a : b;

console.log("El menor es:", menor);

//Ejercicio 56
let numero = Number(prompt("Ingrese un número del 1 al 5:"));

switch (numero) {
    case 1: console.log("uno"); break;
    case 2: console.log("dos"); break;
    case 3: console.log("tres"); break;
    case 4: console.log("cuatro"); break;
    case 5: console.log("cinco"); break;
    default: console.log("Número inválido");
}

//Ejercicio 57
let caracter = prompt("Ingrese un carácter:");

switch (caracter) {
    case ".":
    case ",":
    case ";":
    case ":":
        console.log("Es un signo de puntuación");
        break;

    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
    case "7":
    case "8":
    case "9":
        console.log("Es una cifra numérica");
        break;

    default:
        console.log("Es otro carácter");
}

//Ejercicio 58
let caracter = prompt("Ingrese una letra o número:");

switch (caracter) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
    case "A":
    case "E":
    case "I":
    case "O":
    case "U":
        console.log("Es una vocal");
        break;

    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
    case "7":
    case "8":
    case "9":
        console.log("Es una cifra numérica");
        break;

    default:
        console.log("Es una consonante");
}

//Ejercicio 59
let numero = Number(prompt("Ingrese un número del 1 al 5:"));

if (numero === 1) console.log("uno");
else if (numero === 2) console.log("dos");
else if (numero === 3) console.log("tres");
else if (numero === 4) console.log("cuatro");
else if (numero === 5) console.log("cinco");
else console.log("Inválido");

//Ejercicio 60
let j = prompt("Ingrese un carácter:");

if (j !== null) {
    if (j === "." || j === "," || j === ";" || j === ":") {
        console.log("Puntuación");
    } else if (j >= '0' && j <= '9') {
        console.log("Número");
    } else {
        console.log("Otro");
    }
}

//Ejercicio 61
let m = prompt("Ingrese un carácter:")?.toLowerCase() ?? "";

if ("aeiou".includes(m)) {
    console.log("Vocal");
} else if (m >= '0' && m <= '9') {
    console.log("Número");
} else {
    console.log("Consonante");
}

//Ejercicio 62
let pass;

do {
    pass = Number(prompt("Ingrese contraseña:"));
} while (pass !== 1111);

console.log("Acceso permitido");

//Ejercicio 63
let numero = Number(prompt("Ingrese un número:"));

while (numero !== 0) {
    console.log("El cuadrado es:", numero * numero);
    numero = Number(prompt("Ingrese otro número (0 para salir):"));
}

console.log("Programa finalizado");

//Ejercicio 64
let num1 = Number(prompt("Ingrese el primer número:"));
let num2 = Number(prompt("Ingrese el segundo número:"));

while (num1 !== 0 && num2 !== 0) {
    if (num1 % num2 === 0) {
        console.log(num1 + " es múltiplo de " + num2);
    } else if (num2 % num1 === 0) {
        console.log(num2 + " es múltiplo de " + num1);
    } else {
        console.log("Ninguno es múltiplo del otro");
    }

    num1 = Number(prompt("Ingrese el primer número (0 para salir):"));
    num2 = Number(prompt("Ingrese el segundo número (0 para salir):"));
}

console.log("Programa finalizado");
//Ejercicio 65
let numero = 1;

while (numero <= 10) {
    console.log(numero);
    numero++;
}

//Ejercicio 6
let numero = 26;

while (numero >= 10) {
    console.log(numero);
    numero -= 2;
}

//Ejercicio 67
let numero = 26;

while (numero >= 10) {
    console.log(numero);
    numero = numero - 2;
}

//Ejercicio 68
let numero = Number(prompt("Ingrese un número entero positivo:"));
let cifras = 0;

while (numero > 0) {
    numero = Math.floor(numero / 10);
    cifras++;
}

console.log("El número tiene", cifras, "cifras");



//Ejercicio 69
             ┌───────────────┐
             │    INICIO     │
             └──────┬────────┘
                    │
                    ▼
        ┌─────────────────────────┐
        │ secreto = 7             │
        │ intento = 1             │
        └────────┬────────────────┘
                 │
                 ▼
        ┌─────────────────────────┐
        │ ¿intento <= 3 ?         │
        └───────┬─────────┬───────┘
                │ Sí      │ No
                ▼         ▼
   ┌──────────────────┐   ┌────────────────────────┐
   │ Pedir número al  │   │ Mostrar:               │
   │ usuario          │   │ "Se terminaron los     │
   └────────┬─────────┘   │ intentos"              │
            │             └──────────┬─────────────┘
            ▼                        │
   ┌──────────────────────┐          ▼
   │ ¿numero == secreto?  │     ┌───────────┐
   └───────┬───────┬──────┘     │   FIN     │
           │ Sí    │ No         └───────────┘
           ▼       ▼
┌────────────────┐  ┌──────────────────┐
│ Mostrar:       │  │ Mostrar:         │
│ "¡Correcto!"   │  │ "Incorrecto"     │
└───────┬────────┘  └────────┬─────────┘
        │                    │
        ▼                    ▼
   ┌───────────┐   ┌──────────────────┐
   │   FIN     │   │ intento =        │
   └───────────┘   │ intento + 1      │
                   └────────┬─────────┘
                            │
                            └───────↺