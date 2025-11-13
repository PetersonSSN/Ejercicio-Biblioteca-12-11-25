class GestorBiblioteca {
    // RF001: El sistema debe permitir registrar nuevo libro





}


const libros = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez" }
];

function agregarNuevo() {
  document.getElementById("formularioLibros").addEventListener("submit", function (e) {
    e.preventDefault();

    const datosFormulario = new FormData(this);
    const libroNuevo = Object.fromEntries(datosFormulario.entries());

    libros.push(libroNuevo);
    console.log(libros);
    mostrarLibros();
  });
}

function mostrarLibros() {
  const lista = libros.map(libro => `<li>${libro.titulo} – ${libro.autor}</li>`).join('');
  document.getElementById('mostrar').innerHTML = `<h3>Lista de Libros:</h3><ul>${lista}</ul>`;
}

// activa el listener al cargar la página
agregarNuevo();