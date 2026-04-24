const alumnos = [
    { nombre: "ALBA", notas: [8, 4, 8], asist: 75 },
    { nombre: "ALCORTA", notas: [0, 7, 9], asist: 70 },
    { nombre: "BIRT", notas: [7, 0, 8], asist: 80 },
    { nombre: "BUSTOS", notas: [6, 5, 6], asist: 85 },
    { nombre: "BENJA", notas: [7, 5, 7], asist: 75 },
    { nombre: "CORDOBA", notas: [9, 9, 9], asist: 75 },
    { nombre: "CORREA", notas: [10, 5, 10], asist: 75 },
    { nombre: "DIEZ", notas: [10, 10, 10], asist: 50 },
    { nombre: "DUARTE", notas: [7, 10, 6], asist: 80 },
    { nombre: "FERNANDEZ", notas: [7, 7, 7], asist: 70 },
    { nombre: "FIGUEROA", notas: [8, 6, 8], asist: 80 }
];
//  calcular el promedio
function obtenerPromedio(notas) {
    // Sumamos todas las notas del array
    let suma = notas.reduce((acumulado, notaActual) => acumulado + notaActual, 0);
    let resultado = suma / notas.length;
    return parseFloat(resultado.toFixed(2));
}


const alumnosConPromedio = alumnos.map(alumno => {
    return {
        ...alumno, 
        promedio: obtenerPromedio(alumno.notas) 
    };
});


console.log("Cálculo de Promedios:");
console.table(alumnosConPromedio, ["nombre", "promedio"]);



// morden alfabetico,aprobados y desaprobados



alumnos.sort((a, b) => a.nombre.localeCompare(b.nombre));

alumnos.forEach(alumno => {
    let suma = alumno.notas[0] + alumno.notas[1] + alumno.notas[2];
    alumno.promedio = (suma / 3).toFixed(2);
    alumno.estado = (alumno.promedio >= 6 && alumno.asist >= 75) ? "APROBADO" : "DESAPROBADO";

    
    console.log(alumno.nombre + " | Prom: " + alumno.promedio + " | " + alumno.estado);
});




// funcion agregar alumnos 

function agregarAlumno() {
    // pedido 
    let nombre = prompt("Nombre del alumno:").toUpperCase();
    let n1 = parseFloat(prompt("Nota 1:"));
    let n2 = parseFloat(prompt("Nota 2:"));
    let n3 = parseFloat(prompt("Nota 3:"));
    let asistencia = parseInt(prompt("Porcentaje de asistencia (ej: 75):"));

    // 2. Creamos el objeto del nuevo alumno
    let nuevo = {
        nombre: nombre,
        notas: [n1, n2, n3],
        asist: asistencia
    };

    //Lo metemos en nuestra lista principal
    alumnos.push(nuevo);

    console.log("¡Alumno " + nombre + " agregado con éxito!");
}

// Ahora ejecutamos la función para empezar a cargar
agregarAlumno();




  // SEGUNDO EJERCICIO 
  const alumnos2 = [
    { nombre: "SOSA", notas: [7, 8, 9], asist: 80 },
    { nombre: "PAZ", notas: [9, 8, 7], asist: 90 },
    { nombre: "NAZAR", notas: [10, 5, 6], asist: 75 },
    { nombre: "MOLINA", notas: [7, 5, 9], asist: 80 },
    { nombre: "LOPEZ", notas: [6, 6, 5], asist: 75 },
    { nombre: "CORDOBA", notas: [5, 5, 5], asist: 70 },
    { nombre: "BRITO", notas: [6, 6, 6], asist: 70 },
    { nombre: "ADLER", notas: [4, 5, 7], asist: 75 }
];

// UNIMOS: El array resultante se crea combinando el anterior con el nuevo
const arrayResultante = alumnos.concat(alumnos2);
console.log("Total alumnos: " + arrayResultante.length);

//lista de aprobados
const aprobados = [];
const desaprobados = [];

arrayResultante.forEach(alumno => {
    // Calculamos el promedio
    let promedio = (alumno.notas[0] + alumno.notas[1] + alumno.notas[2]) / 3;
    alumno.promedio = promedio.toFixed(2);

    // Condición: Promedio >= 6 y Asistencia >= 75
    if (promedio >= 6 && alumno.asist >= 75) {
        aprobados.push(alumno);
    } else {
        desaprobados.push(alumno);
    }
});

console.log("--- LISTA DE APROBADOS ---");
console.table(aprobados, ["nombre", "promedio", "asist"]);

console.log("--- LISTA DESAPROBADOS ---");
console.table(desaprobados, ["nombre", "promedio", "asist"]);


// 1. Ordenamos los aprobados (Mayor promedio primero)
aprobados.sort((a, b) => b.promedio - a.promedio);

// 2. Ordenamos los desaprobados (Mayor promedio primero)
desaprobados.sort((a, b) => b.promedio - a.promedio);

// 3. MOSTRAMOS TABALA APROBADOS
console.log("--- ✅ APROBADOS  ---");
console.table(aprobados, ["nombre", "promedio", "asist"]);
//4. MOSTRAR TABLA DESAPOBADOS
console.log("--- ❌ DESAPROBADOS  ---");
console.table(desaprobados, ["nombre", "promedio", "asist"]);