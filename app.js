/*
OBJETIVO:
Conectar tudo.

PASSO A PASSO:

1) Capturar inputs do formulário.
2) Escutar clique do botão.
3) Validar dados.
4) Criar objeto transação.
5) Atualizar estado.
6) Re-renderizar UI.
7) Limpar formulário.

IMPORTANTE:
Sempre que adicionar uma transação:
- Atualizar lista
- Atualizar cards

Pergunta:
O que deve acontecer quando a página recarrega?
*/




import { adicionarTransacao, obterTransacoes } from "./state/state.js";
import { renderizarCards, renderizarTransacoes } from "./userInterface/userInterface.js";



const form = document.querySelector(".receitas");
const btnAdicionar = document.querySelector(".adiciona-historia");
const inputDescricao = document.querySelector("#descricao");
const inputValor = document.querySelector("#quantidade");
const selectTipo = document.querySelector("#tipo-transacao");  


//Na abertura da página, mostrar transações registadas até à data na app
const transacoesInicio = obterTransacoes();
renderizarTransacoes(transacoesInicio);
renderizarCards(transacoesInicio);


function criarTransacao(descricao, valor, tipo) { //funcao para criar objeto transacao
    const objTransacao = {
        id : Date.now(), //Milisegundos desde 1970, serve como identificador único de cada transação;
        descricao: descricao,
        tipo: tipo,
        data: new Date().toLocaleDateString(), //cria objeto de classe Date, e o método transforma info em string, dando dd/mm/yyyy
        valor: valor
    }

    return objTransacao;
};

function validarInputs(descricao, valor, tipo) {
    if (!descricao || descricao.trim() === "") {
        alert("Digite uma descrição.");            //alert é o indicado pois dá logo feedback ao utilizador
        return false;   
    };
    if (!valor || valor <= 0) {
        alert("Digite um valor. Tem de ser maior que 0");
        return false;
    };
    if (!tipo) {
        alert("Selecione um tipo de transação receita/despesa.");
        return false;
    };
    return true;
};




btnAdicionar.addEventListener("click", function(e) {
    
    let textoDescricao = inputDescricao.value;
    let textoValor = inputValor.valueAsNumber; //input, msm tendo type number, guarda em string, necessario converter para Num
    let textoTipo = selectTipo.value;
    
    if (!validarInputs(textoDescricao, textoValor, textoTipo)) {
        return false;
    };

    const transacao = criarTransacao(textoDescricao, textoValor, textoTipo); //criação objeto transacao com os inputs do user
    adicionarTransacao(transacao); //adicionar transacao ao state(array em memória) e atualizar local storage
    
    const transacoes = obterTransacoes(); //array em memória state
    renderizarTransacoes(transacoes);
    renderizarCards(transacoes);

    //limpar formulário
    inputDescricao.value = "";
    inputValor.value = "";
    selectTipo.value = "";

});

