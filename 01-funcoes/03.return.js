function somar(a, b) {
    return a + b;

}
const resultado = somar(15, 30);

console.log(resultado);

console.log(somar(7, 9));

let ligado = false;

// function ligadesliga(valor) {
//     if (ligado === false) {
//         ligado = true;
//         return "Ligado"
//     } else {
//         ligado = true;
//         return "Desligado"
//     }
// }
function ligadesliga(){
    ligado = !ligado
    return ligado ? "ligado" : "Desligado"
}
console.log(ligaDesliga());
console.log(ligaDesliga());