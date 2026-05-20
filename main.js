// primeira variavel - selecionei o id titulo
let titulo = document.getElementById('titulo');
// segunda variavel - selecionei o id meu botao da tag botton
let botao = document.getElementById('meuBotao');
// terceira variavel - selecionei o id conteudo da tag paragrafo
let conteudo = document.getElementById('conteudo');
// adicionei conteudo na tag h1

//modificar texto do titulo
titulo.textContent = "titulo modificado";

//adicionar um evento ao botao
botao.addEventListener("click", function(){
    conteudo.textContent = "O botão foi clicado!"
});
// adicionando a classe
conteudo.classList.add('conteudoClasse');
// adicionando a classe no titulo com id titulo
titulo.classList.add('tituloClasse');
