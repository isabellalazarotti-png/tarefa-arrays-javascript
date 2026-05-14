
let listaCompras = [];

listaCompras.push("Arroz", "Feijão", "Leite", "Café", "Detergente");


listaCompras.pop();

for (let item of listaCompras) {
    console.log("- " + item);
}


console.log("Total de itens: " + listaCompras.length);