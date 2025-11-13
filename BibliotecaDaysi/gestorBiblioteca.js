// la casa completa : GestorBibliteca
// Habitaciones, cocina..etc: Libros. usuario, prestamos
//cimientos: base de datos


class GestorBiblioteca {
    //RF001: regsitara nuevos lirbos
    static async registrarLibro(datosLibro) {
        console.log("intentando registrar libro", datosLibro.titulo)
        // por ahora solo mostramos lo que recibimos
        console.log("Datos del libro:", datosLibro);
        //simnulamos que funicona aunque no se guarde
        return {
            mensaje: "libro registrado(simulacion)",
            datos: datosLibro
        }

    }

    //RF002: buscar titulo por libro

    static async buscarPorTitulo(titulo) {
        console.log("Buscar Libros por Titulo", titulo);
        //simulamos rsultados de busqueda
        return [
            { titulo: "Cien años de soledad,", autor: "Garcia Marquez" },
            { titulo: "El amor en tiempos de colera", autor: "Garcia Marquez" }
        ]
    }
}



async function pruebaSimple() {
    console.log("Pueba 1 registar libro")
    const resultado = await GestorBiblioteca.registrarLibro(
        {
            titulo: "mi primer libro",
            autor: "yo misma"
        })


    console.log("resultado", resultado);

    console.log("\n Prueba 2 - Buscar libro");
    const busqueda = await GestorBiblioteca.buscarPorTitulo("amor");
    console.log("reaultados busqueda", busqueda);
}



// ejecurtar prueba
pruebaSimple()