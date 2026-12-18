//script.js
async function carregarSeries() {
    try{
        //código que pode ser erro
    
    const resposta  = await fetch("https://api.tvmaze.com/shows");
    const series = await resposta.json()
    console.log(series);

    }catch(erro){
        //O que fazer se der erro
        console.log("Deu erro:",erro);
    }
    
}
carregarSeries();
const numeros  = [1,2,3];
const dobro = numeros.map(funcion(numero){
    return numero *2;

});
console.log(dobro);
//[2,4,6]

