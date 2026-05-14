
let numeros = [15, 42, 7, 89, 23, 54];

let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {
   
    if (numeros[i] > maiorNumero) {
      
        maiorNumero = numeros[i];
    }
}


console.log("O maior número é:", maiorNumero);