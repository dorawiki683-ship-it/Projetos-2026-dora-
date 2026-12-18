const times =document.getElementById("times")
async function BuscaTimes() {
    //Criar a ponte entre meu sistema e a AP
    try{
    const resultado = await fetch("https://www.thesportsdb.com/api/v1/json/123/search_all_teams.php?l=Brazilian%20Serie%20A")
    const dadosTratados = await resultado.json()
    //Jogar as informações para tela

    const card = dadosTratados.teams.map(function(time){
    
    return`
    
    <div class="card">
    <img src=${time.strBadge}>
    <h1>Nome do time:${time.strTeam}</h1>
    <p>nome do estadio: ${time.strStadium}
    </div>
    

            `
})
    times.innerHTML = card.join("")
}catch(error){
console.log("Não funcionou",error)
}

}
BuscaTimes()
