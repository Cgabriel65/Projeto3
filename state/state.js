
/*
OBJETIVO:
Centralizar o controle das transações em memória.

PENSAMENTO:

1) Carregar as transações salvas quando o sistema iniciar.
2) Criar função para:
   - Retornar lista atual.
   - Adicionar nova transação.
   - (Opcional) remover transação.
3) Sempre que alterar o estado:
   - Atualizar o localStorage.

REFLEXÃO:
- Por que não manipular o localStorage diretamente no UI?
- O que significa separar responsabilidade?

DESAFIO:
Como garantir que o array nunca fique fora de sincronia?
*/



//Módulo state é responsável por conter array em memória (state) e manipulação do mesmo. 

import {guardarDados, carregarDados} from "../storage/storage.js";




//é recomendável ter esta variavel fora do scop
// e das funçoes? ou devia chamar a funcao carregar dentro de cada funcao?
//R: Sim porque ter de carregar varias vezes do local storage fica muito pouco eficiente (estado em memoria)

//state ==> memória que representa o estado da aplicação neste momento
let transacoes = carregarDados (); //array de objetos (state) com transacoes {id: ?, descricao: , tipo: , data: , valor: }

export function obterTransacoes() {
   return transacoes;
};

export function adicionarTransacao(objeto) {
   transacoes.push(objeto);  //adicionar transacao ao state(array em memória)
   guardarDados(transacoes); //atualiza local storage com as alterações feitas
};

export function removerTransacao(id) {
   transacoes = transacoes.filter(transacao => transacao.id != id); //atualiza array em memoria
   guardarDados(transacoes);  //atualiza array no LocalStorage
   
};


