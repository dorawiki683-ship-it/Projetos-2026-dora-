"use client"
import { useState } from "react";
export default function Tarefas(params) {
   
   const diaSemana = "Segunda-feira";
   const data = "30 de novembro";
   const titulo = "Minhas tarefas";

   const total = 5;
   const concluidas =4;
   const porcentagem = Math.round((concluidas / total) * 100);
   const listaTarefas = ["Fazer liçao","Tirar o lixo","Estudar Next"]
   const[ listaTarefasState,setlistaTarefasState]= useState([])
   const[tarefa,setTarefa] = useState("")
   
   function adicionar(){
    setlistaTarefasState([...listaTarefasState,tarefa])
    
   }
   
    return(
       <>
<div  className=" font-bold h-150 w-150 bg-gray-100 rounded-md ml-100 flex flex-col  gap-10" >
                <div className="flex gap-2 justify-center ">
                <p className="text-3xl">📝</p>
            <h1 className="text-3xl">Minhas tarefas</h1>
                </div>
            <div className="flex gap-5 justify-center">
                <input value={tarefa} onChange={(e)=>setTarefa(e.target.value)} placeholder="Digite a tarefa" className="bg-white border border-black p-3 w-80 h-12 rounded-md"  />
                <button onClick={adicionar} className="bg-blue-700 rounded-md w-50 cursor-pointer text-white" >Adicionar</button>
            </div>
        <div className="flex justify-center gap-20 m-4">
            <button className="cursor-pointer bg-blue-700 rounded-md w-50 text-white ">Todas</button>
            <button className="cursor-pointer bg-blue-700 rounded-md w-50 text-white">Pendentes</button>
            <button className="cursor-pointer bg-blue-700 rounded-md w-50 text-white ">Concluidas</button>
        </div>

<p>{concluidas}de {total}concluiudas</p>
<span>{porcentagem}%</span>
{/*barra de progresso*/}
<div className="h-2 bg-slate-100 rounded-full">
    <div className="h2 bg-indigo-500 rounded-full" 
    style={{width:`${porcentagem}%`}} />
 </div>
 <p>{total - concluidas} tarefas pendentes</p>
 <h1>titulo:{titulo}</h1>
 <h1>data :{data}</h1>
 <h1>dia da semana:{diaSemana}</h1>
<ul>
    {
     listaTarefasState.map((tarefa,index)=>( 
        <li key={index} >Tarefa{tarefa}</li>
     ))   
    }
</ul>
 <button>Limpar concluidas</button>
    </div>
 
    </>







    

    )
    
}