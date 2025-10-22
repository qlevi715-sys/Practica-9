function promedioRest(...numeros) {
  if (numeros.length === 0) return 0;
  const suma = numeros.reduce((a, b) => a + b, 0);
  return suma / numeros.length;
}

function promedioArguments() {
  if (arguments.length === 0) return 0;
  let suma = 0;
  for (let i = 0; i < arguments.length; i++) {
    suma += arguments[i];
  }
  return suma / arguments.length;
}

console.log("Promedio con Rest Parameters:");
console.log(promedioRest(5, 10, 15)); 
console.log(promedioRest(3, 6));      

console.log("Promedio con Objeto Arguments:");
console.log(promedioArguments(5, 10, 15)); 
console.log(promedioArguments(3, 6)); 


function mezclar(...arrays) {
  return arrays.flat(); 
}

console.log("Mezclar Arrays:");
console.log(mezclar([1, 2], [3], [4, 5]));
console.log(mezclar([10], [20, 30], [40])); 

function contarArgumentos() {
  return arguments.length;
}

console.log("Cantidad de argumentos:");
console.log(contarArgumentos(1, 2, 3, 4)); 
console.log(contarArgumentos("a", "b"));   
console.log(contarArgumentos());           