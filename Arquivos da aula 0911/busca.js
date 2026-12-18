const lista = document.getElementById("lista")
async function BuscarFilme() {
  try {
const resposta = await fetch("https://api.tvmaze.com/shows")
const series = await resposta.json()
const card = series.map(function(serie){

return`
<div class="card">  
<img src="${serie.url}">
<h2>${serie.name} </h2>
<p>${serie.language}</p>
</div>
`

})
lista.innerHTML = card.join("")

  }catch(error){

  }
  
  
} 
BuscarFilme()