// ARRAY DE OBJETOS (PELÍCULAS)
const peliculas = [
  { id: 1, titulo: "El Padrino", anio: 1972, genero: "Drama", valoracion: 9.2 },
  { id: 2, titulo: "Interestelar", anio: 2014, genero: "Ciencia ficción", valoracion: 8.7 },
  { id: 3, titulo: "El Caballero Oscuro", anio: 2008, genero: "Acción", valoracion: 9.0 },
  { id: 4, titulo: "Pulp Fiction", anio: 1994, genero: "Crimen", valoracion: 8.9 },
  { id: 5, titulo: "Parásitos", anio: 2019, genero: "Thriller", valoracion: 8.5 },
  { id: 6, titulo: "Blade Runner 2049", anio: 2017, genero: "Sci-fi", valoracion: 8.0 },
  { id: 7, titulo: "La La Land", anio: 2016, genero: "Musical", valoracion: 8.0 },
  { id: 8, titulo: "Matrix", anio: 1999, genero: "Ciencia ficción", valoracion: 8.7 },
  { id: 9, titulo: "Whiplash", anio: 2014, genero: "Drama", valoracion: 8.5 },
  { id: 10, titulo: "Mad Max: Fury Road", anio: 2015, genero: "Acción", valoracion: 8.1 }
];

// Generar tabla dinámicamente
const tbody = document.getElementById("tablaPeliculas");

peliculas.forEach(pelicula => {
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${pelicula.id}</td>
    <td>${pelicula.titulo}</td>
    <td>${pelicula.anio}</td>
    <td>${pelicula.genero}</td>
    <td>${pelicula.valoracion}</td>
  `;
  tbody.appendChild(fila);
});
