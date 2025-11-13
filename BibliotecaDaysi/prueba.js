//La casa completa: GestorBiblioteca
//Habitaciones, cocina, baño: libros, usuarios, prestamo
//cimientos: Base datos

// EJEMPLO PARA PRINCIPIANTES - PASO 1

class GestorBiblioteca {

    // RF001: Registrar nuevos libros
    //Metodo Estatatico: Sin crear una instancia de las clases
    //async permite usar await para operaciones asincronas(simuladas)
    static async registrarLibro(datosLibro) {
        console.log("Intentando registrar libro:", datosLibro.titulo);





        //validaciones basicas
        if (!datosLibro.titulo) {
            throw new Error("El titulo es Obrigatorio")
        }
        if (!datosLibro.autor) {
            throw new Error("El Autor es Obrigatorio")
        }




        //crear el ojeto del libro
        //instanciamos la clase libro con los datos proporcionados
        const libro = new Libro(datosLibro);
        console.log("libro creado", libro.describir());


        //Simulacion de guardado en base de datos
        await libro.guardar();
        return {
            mensaje: " Libro registrado correctamente",
            libro: libro
        };





        // Por ahora, solo mostramos lo que recibimos
        console.log("Datos del libro:", datosLibro);

        // Simulamos que funciona (aunque no guarda realmente)
        return {
            mensaje: "Libro registrado (simulación)",
            datos: datosLibro
        };
    }

    // RF002: Buscar libros por título
    static async buscarPorTitulo(titulo) {
        console.log("Buscando libros con título:", titulo);


        //validar la entrada
        if (!titulo || titulo.trim() === "") {
            throw new Error("El termino de busqueda no puede esta vacio");
        }

        //delegamos la busqueda a la calase de BaseDatos
        const resultados = await BaseDatos.buscarLibros(titulo);
        console.log(`Encontrados ${resultados.lenght} resultados`)

        // Simulamos resultados de búsqueda
        return /*[
            { titulo: "Cien años de soledad", autor: "García Márquez" },
            { titulo: "El amor en los tiempos del cólera", autor: "García Márquez" }
        ];*/
        resultados
    }



    //R003 REALIZAR EL PRESTAMO DEL LIBRO


    static async prestarLibro(idLibro, idUsuario, fechaDevolucion) {
        console.log("procesando prestamos del libro...")

        if (!idLibro || idUsuario || fechaDevolucion) {
            throw new Error("Faltan datos necesaroos para el prestamo");
        }

        //BUSCAR LIBRO USUARIO
        //Estas oprecaiones serian acrincornicas en un sistma real
        const libro = await Libro.buscarPorId(idLibro);
        const usuario = await Usuario.buscarPorId(idUsuario);

        console.log(` Libro: ${libro.titulo}`);
        console.log(` Usuario: ${usuario.nombre}`);


        if (libro.disponible) {
            throw new Error("libro no esta disponibles para prestamo");
        }

        //crear registro de prestamo
        const prestamo = new Prestamo({
            libro: idLibro,
            usuario: idUsuario,
            fechaDevolucion: new Date(fechaDevolucion)
        });

        //Actualizar el estado del libro

        libro.marcarComoPrestado();
        await libro.guardar();

        //guardar prestamo
        await prestamo.guardar();
        console.log("Prestamo registrado con exito");
        return prestamo;




    }





}














// probar si funciona
/*/async function pruebaSimple() {
    console.log("Prueba 1 Registrar libro");
    const resultado = await GestorBiblioteca.registrarLibro(
        {
            titulo: "mi primer libro",
            autor: "yo misma"
        });

    console.log("resultado:", resultado);

    console.log("\n Prueba 2 - Buscar libro");
    const busqueda = await GestorBiblioteca.buscarPorTitulo("amor");
    console.log("resultados búsqueda", busqueda);

}
//ejecutar prueba
pruebaSimple() */


//*************************************************************************** */

/* Las clases en JavaScript son plantillas para crear objetos, que encapsulan datos (propiedades) y el código necesario para trabajar con ellos (métodos). Se definen con la palabra clave class y permiten crear múltiples instancias (objetos) con características similares, como un modelo de usuario con nombre, apellido y edad. Aunque la sintaxis ES6 se basa en el modelo de prototipos de JavaScript, proporciona una forma más limpia y estructurada de trabajar con la programación orientada a objetos. 
Características principales
Plantilla para objetos: Actúan como un plano o molde para crear nuevos objetos, que son instancias de la clase.
Encapsulación: Agrupan datos y métodos relacionados en una sola unidad.
Método constructor: Un método especial para inicializar objetos. Cuando se crea una nueva instancia con new, se llama a constructor para establecer las propiedades iniciales.
Métodos: Funciones asociadas a la clase que los objetos pueden ejecutar.
Propiedades: Atributos que almacenan datos. Se definen dentro del constructor usando this.
Herencia: Permiten extender una clase existente para crear una nueva que herede sus propiedades y métodos, añadiendo o modificando comportamientos.  */


//******************************************************** */
class Libro {
    //constructor para inicializar las propiedades del libro
    constructor(datosLibro) {
        //Propiedades del libro:
        this.id = "libro_" + Date.now();//ID unico basado en la fecha deregistro
        this.titulo = datosLibro.titulo //Titulo  obligatorios
        this.autor = datosLibro.autor //Autor obligatorios
        this.isbn = datosLibro.isbn //ISBN opcional
        this.disponible = true; //Estado de disponibilidad
        this.fechaRegistro = new Date(); //fecha de registro
    }

    //Metodo para describir el libro
    describir() {
        return `${this.titulo} por ${this.autor} ${this.disponible ? "(Disponible)" : "(Prestado)"}`;
    }


    //metodo: marcar como prestado
    //cambia el estado de disponibilidad
    marcarComoPrestado() {
        this.disponible = false;
        console.log(`El libro "${this.titulo}" ha sido marcado como prestado.`);


    }

    //metodo: marcar como disponible
    marcarComoDisponible() {
        this.disponible = true;
        console.log(`El libro "${this.titulo}" ha sido marcado como disponible.`);
    }

    //simulacion de guardado en base de datos
async guardar() {
    //simulacion de operacion asincrona que muestra retardo











    // async guardar() {
    //     console.log(`Guardando el libro "${this.titulo}" en la base de datos (simulación)...`);
    //     //simulacion de retardo
    //     return new Promise((resolve) => {
    //         setTimeout(() => {
    //             console.log(`Libro "${this.titulo}" guardado con éxito.`);
    //             resolve();
    //         }, 1000);
    //     });
    // }

}



//metodo: buscar libro por ID
static async buscarPorId(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            //simulacion de libro encontrado
           const libro = new Libro({
                titulo: "Libro Simulado",
                autor: "Autor Simulado"
            });
            libro.id = id;
            resolve(libro);
        }, 100);
    });
}
}
//*************************************************************************** */    

//Clase Usuario
class Usuario {
    constructor(datosUsuario) {
        this.id = "usuario_" + Date.now();
        this.nombre = datosUsuario.nombre;
        this.email = datosUsuario.email;
        this.datosUsuario.telefono || "";
    }
    describir() {
        return `${this.nombre} (${this.email})`;
    }


//metodo: buscar usuario por ID
    static async buscarPorId(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            //simulacion de libro encontrado
           const usuario = new Usuario({
                nombre: "Maria Perez",
                email: "ana@correo.com"
            });
            usuario.id = id;
            resolve(usuario);
        }, 100);
    });
}

}

/*************************************************************************** */
//Clase Prestamo
class Prestamo {    

constructor(datosPrestamo) {
        this.id = "prestamo_" + Date.now();
        this.libro = datosPrestamo.libro; //ID del libro prestado
        this.usuario = datosPrestamo.usuario; //ID del usuario que realiza el prestamo
        this.fechaPrestamo = new Date();//Fecha del prestamo
        this.fechaDevolucion = datosPrestamo.fechaDevolucion; //Fecha prevista de devolucion
        this.estado = "activo"; //Estado del prestamo: activo, devuelto
    }
    describir() {
        return `Prestamos ${this.id}: Libro ${this.libro} a Usuario ${this.usuario}, Devuelve el ${this.fechaDevolucion.toDateString()}`;
    }
}

//Metodo simulado guardar prestamo
async guardar() {
    console.log(`Guardando el prestamo "${this.id}" en la base de datos (simulación)...`);}
    