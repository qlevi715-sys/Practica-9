function crearContador() {
  let contador = 0;

  return {
    incrementar: function() {
      contador++;
      return contador;
    },
    decrementar: function() {
      contador--;
      return contador;
    },
    obtenerValor: function() {
      return contador;
    }
  };
}

const contadorA = crearContador();
const contadorB = crearContador();

console.log("Contador A:");
console.log(contadorA.incrementar()); 
console.log(contadorA.incrementar()); 
console.log(contadorA.obtenerValor());

console.log("Contador B:");
console.log(contadorB.incrementar()); 
console.log(contadorB.decrementar());
console.log(contadorB.obtenerValor());
