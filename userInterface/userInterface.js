/*
OBJETIVO:
Atualizar a interface sempre que o estado mudar.

PENSAMENTO:

1) Selecionar o container da lista.
2) Limpar o conteúdo antes de renderizar novamente.
3) Para cada transação:
   - Criar elemento HTML dinamicamente.
   - Inserir no DOM.
4) Atualizar os cards com os valores calculados.

REFLEXÃO:
- Por que limpar antes de renderizar?
- O que acontece se não limpar?

DESAFIO:
Como aplicar classes diferentes para receita e despesa?
*/

import { obterTransacoes, removerTransacao } from "../state/state.js";
import { despesasTotal, receitasTotal, saldoTotal} from "../transactions/transactions.js";

const listaTransacoes = document.querySelector(".lista-transacoes");

const valorSaldo = document.querySelector(".card-saldo .valor"); 
const valorReceitas = document.querySelector(".card-receitas .valor");  
const valorDespesas= document.querySelector(".card-despesas .valor");  



//
function limparLista() {  //limpar historico de transações
   listaTransacoes.innerHTML = "";  
}


//funções de renderizar vao ser responsaveis por criar e adicionar elementos, aos elementos já existentes no html

export function renderizarTransacoes (transacoes) {  //recebe array de transacoes e renderiza no historico de transacoes
   limparLista();
   
   
   transacoes.forEach(transacao => {

      const itemTransacao = document.createElement("div");
      itemTransacao.classList.add("item-transacao");  //cada item transacao(linha), vai respeitar grid definida no CSS
      
      const descricaoTransacao = document.createElement("span");  //Descricao 
      descricaoTransacao.textContent = transacao.descricao; 
      descricaoTransacao.classList.add("nome-transacao");
      itemTransacao.appendChild(descricaoTransacao);

      const tipoTransacao = document.createElement("span");   //Tipo
      tipoTransacao.textContent = transacao.tipo;
      tipoTransacao.classList.add("etiqueta"); //adiciona caixa nas categorias (receita/despesa)
      transacao.tipo === "receita" ? tipoTransacao.classList.add("etiqueta-receita") : tipoTransacao.classList.add("etiqueta-despesa");
      itemTransacao.appendChild(tipoTransacao);

      const dataTransacao = document.createElement("span");   //Data
      dataTransacao.textContent = transacao.data;
      itemTransacao.appendChild(dataTransacao);
      dataTransacao.classList.add("data-transacao");

      const valorTransacao = document.createElement("span"); //Valor
      valorTransacao.textContent = formatarMoeda(transacao.valor);
      itemTransacao.appendChild(valorTransacao);
      valorTransacao.classList.add("valor-transacao");
      transacao.tipo === "receita" ? valorTransacao.classList.add("etiqueta-receita") : valorTransacao.classList.add("etiqueta-despesa");

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "X";
      deleteButton.classList.add("deleteButton")
      itemTransacao.appendChild(deleteButton);

      deleteButton.addEventListener("click", () => {
         removerTransacao(transacao.id);
         const arrayAtualizado = obterTransacoes();
         renderizarTransacoes(arrayAtualizado);
         renderizarCards(arrayAtualizado);

      })


      listaTransacoes.appendChild(itemTransacao);   //Adicionar linha à div responsável pelo historico completo
      

   
   });

};

export function renderizarCards(transacoes) {     //recebe array de transacoes e renderizaCards do balanço

   valorSaldo.textContent = formatarMoeda(saldoTotal(transacoes));   
   valorReceitas.textContent = formatarMoeda(receitasTotal(transacoes));
   valorDespesas.textContent = formatarMoeda(despesasTotal(transacoes));
};

function formatarMoeda(valor) {
   return valor.toLocaleString("pt-PT", {            //formata valor de acordo com a região, PT: 1,000.00, (funciona para Numbers e Dates)
      style: "currency",                             //formatar como dinheiro
      currency: "EUR"                                //define moeda
                                                     //por defeito, 2 casas decimais                                                      

   });
}

