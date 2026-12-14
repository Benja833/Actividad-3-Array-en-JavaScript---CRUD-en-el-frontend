// Array inicial de personas
const personas = [
  { nombre: "Juan", edad: 30, dni: 30111222 },
  { nombre: "María", edad: 25, dni: 35222333 },
  { nombre: "Pedro", edad: 42, dni: 25333444 },
  { nombre: "Juan", edad: 19, dni: 42444555 },
  { nombre: "Lucía", edad: 35, dni: 31555666 },
];

// 1) Mostrar todas las personas
function mostrarPersonas() {
  console.log("--- Listado de personas ---");
  if (personas.length === 0) {
    console.log("No hay personas cargadas.");
    return;
  }
  personas.forEach((p, i) => {
    console.log(`${i + 1}. ${p.nombre} - ${p.edad} años - DNI: ${p.dni}`);
  });
}

// 2) Agregar una persona (no permite DNI repetido)
function agregarPersona(nombre, edad, dni) {
  if (personas.some((p) => p.dni === dni)) {
    console.log(`Ya existe una persona con DNI ${dni}.`);
    return;
  }
  personas.push({ nombre, edad, dni });
  console.log(`Persona agregada: ${nombre} (DNI ${dni}).`);
}

// 3) Buscar una persona por DNI
function buscarPersona(dni) {
  const persona = personas.find((p) => p.dni === dni);
  if (persona) {
    console.log("Persona encontrada:", persona);
  } else {
    console.log(`No se encontró ninguna persona con DNI ${dni}.`);
  }
  return persona;
}

// 4) Buscar personas por nombre (puede haber varias)
function buscarPersonas(nombre) {
  const resultado = personas.filter(
    (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
  );
  if (resultado.length > 0) {
    console.log(`Se encontraron ${resultado.length} persona(s) llamada(s) "${nombre}":`);
    resultado.forEach((p) => console.log(p));
  } else {
    console.log(`No se encontraron personas con el nombre "${nombre}".`);
  }
  return resultado;
}

// 5) Eliminar una persona por DNI
function eliminarPersona(dni) {
  const indice = personas.findIndex((p) => p.dni === dni);
  if (indice === -1) {
    console.log(`No se encontró ninguna persona con DNI ${dni}.`);
    return;
  }
  const [eliminada] = personas.splice(indice, 1);
  console.log(`Persona eliminada: ${eliminada.nombre} (DNI ${dni}).`);
}

// 6) Modificar una persona por DNI (solo cambia los datos que se pasen)
function modificarPersona(dni, nuevosDatos) {
  const persona = personas.find((p) => p.dni === dni);
  if (!persona) {
    console.log(`No se encontró ninguna persona con DNI ${dni}.`);
    return;
  }
  if (nuevosDatos.nombre !== undefined) persona.nombre = nuevosDatos.nombre;
  if (nuevosDatos.edad !== undefined) persona.edad = nuevosDatos.edad;
  console.log("Persona modificada:", persona);
}

// ---- Pruebas ----
mostrarPersonas();
agregarPersona("Ana", 28, 38666777);
buscarPersona(25333444);
buscarPersonas("Juan");
eliminarPersona(35222333);
modificarPersona(30111222, { edad: 31, nombre: "Juan Carlos" });
mostrarPersonas();