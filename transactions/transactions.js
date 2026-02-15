/*
OBJETIVO:
Calcular saldo total, total de receitas e total de despesas.

PENSAMENTO:

1) O saldo começa em 0.
2) Para cada transação:
   - Se for receita, soma.
   - Se for despesa, subtrai.
3) Para calcular totais separados:
   - Filtrar por tipo.
   - Somar valores.

DICA IMPORTANTE:
Use reduce().

Pergunta:
- O que é o acumulador?
- Qual deve ser o valor inicial?

Exemplo mental:
[100, -50, 200]
Resultado esperado: 250

Não escreva loops tradicionais.
*/


//Este módulo é apenas responsável pelas operações matemáticas necessárias pelo exercício

//Devo voltar a carregar dados em variavel transacoes aqui?
//R: Não, este ficheiro são funções matemáticas puras, n lhe interessa saber o que é o storage e o state;



export function saldoTotal (transacoes) {

   return transacoes.reduce((acc, transacao) => {

      if (transacao.tipo === "receita") {   //se tipo de transacao for receita, adiciona valor ao acumulador
         return acc + transacao.valor;
      }   
      if (transacao.tipo === "despesa") {                        //se for despesa retira, se array tiver vazio , tmb entra nesta parte
         return acc - transacao.valor;
      }
      return acc;    //caso haja um tipo diferente do previsto a função ignora, e não para
   }, 0);
}; 

function receitas (transacoes) {   //retorna array só com as receitas 
   return transacoes.filter((transacao) => transacao.tipo === "receita");
};


export function receitasTotal(transacoes) {                      //posso tentar fazer tudo no reduce, sem a funçao com filter
   const listaReceitas = receitas(transacoes);
   return listaReceitas.reduce((acc, transacao) => acc + transacao.valor, 0);
};


function despesas(transacoes) {
   return transacoes.filter(transacao => transacao.tipo === "despesa");
};


export function despesasTotal(transacoes) {
   const listaDespesas = despesas(transacoes);
   return listaDespesas.reduce((acc, despesa) => acc + despesa.valor, 0);
};

