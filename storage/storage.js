/*
OBJETIVO:
Salvar e recuperar as transações no localStorage.

PENSAMENTO:

1) Precisamos definir uma chave fixa para armazenar os dados.
2) Quando salvar:
   - Converter array de objetos para JSON.
   - Usar localStorage.setItem().
3) Quando carregar:
   - Buscar com localStorage.getItem().
   - Se existir, converter de volta com JSON.parse().
   - Se não existir, retornar array vazio.

PERGUNTAS PARA VOCÊ:
- O que acontece se não existir nada salvo?
- Por que precisamos usar JSON.stringify?
- O que localStorage realmente armazena?

DICA:
localStorage só aceita strings.
*/


//Este módulo é unicamente responsável por guardar dados no local storage(objeto JS => JSON (string)); carregar dados do local storage (string => objeto JS), para futura manipulação
const chave = "transacoes";

export function guardarDados(transacoes) {
   localStorage.setItem(chave, JSON.stringify(transacoes));   //Converter array de objetos para JSON(string).
}

export function carregarDados() {

   try{

   const dados = localStorage.getItem(chave);
   return dados ? JSON.parse(dados) : [];   //parse para converter de formato JSON(string) de volta para objeto JS para ser manipulavel

   } catch {
      return [];  //melhor que a app devolva pagina sem informação do que tela branca com erro inesperado;
   }
}

