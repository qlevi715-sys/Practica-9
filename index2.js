function crearPerfil(nombre, edad = 18, ciudad = "No especificada", profesion = "Estudiante") {
  if (!nombre) throw new Error("El parámetro 'nombre' es obligatorio.");
  return { nombre, edad, ciudad, profesion };
}

const perfil1 = crearPerfil("Ana");

const perfil2 = crearPerfil("Luis", 25);

const perfil3 = crearPerfil("María", undefined, "Madrid");

const perfil4 = crearPerfil("Carlos", undefined, undefined, "Ingeniero");

console.log(perfil1);
console.log(perfil2);
console.log(perfil3);
console.log(perfil4);