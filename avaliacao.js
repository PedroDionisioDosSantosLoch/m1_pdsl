const catalogo = [
  { id: 1, titulo: "Matrix", ano: 1999, nota: 8.7, genero: "Ficção Científica" },
  { id: 2, titulo: "O Poderoso Chefão", ano: 1972, nota: 9.2, genero: "Drama" },
  { id: 3, titulo: "A Origem", ano: 2010, nota: 8.8, genero: "Ficção Científica" },
  { id: 4, titulo: "Interestelar", ano: 2014, nota: 8.6, genero: "Ficção Científica" },
  { id: 5, titulo: "Pulp Fiction", ano: 1994, nota: 8.9, genero: "Crime" },
];

//Função1
console.log("Função 1")

listarFilmesDeGenero()

function listarFilmesDeGenero(genero) {
  const existe = catalogo.filter((catalogo => catalogo.genero == "Ficção Científica"))
  console.log(existe)
}
//Função2
console.log("Função 2")
gerarListaDeTitulos()


function gerarListaDeTitulos() {
  const titulos = catalogo.map(titulos => titulos.titulo)
  console.log(titulos)
}
//Função3
console.log("Função 3")
gerarRelatorioDeFilmes()
function gerarRelatorioDeFilmes(anoMinimo) {
  const filmesmodernos = catalogo.filter(catalogo => catalogo.ano < 2000)
  
  const titulos = filmesmodernos.map(filme => filme.titulo)
  console.log(titulos)
  
}