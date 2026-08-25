// Seleciona todos os botões de avanço
const avanca = document.querySelectorAll('.btn-proximo');

// Percorre cada um dos botões
avanca.forEach(button => {
    button.addEventListener('click', function(){
        // Obtém o elemento que está visível no momento (com a classe .ativo)
        const atual = document.querySelector('.ativo');
        
        // Monta o ID do próximo passo concatenando 'passo-' com o número do atributo data-proximo
        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');

        // Remove a classe 'ativo' do passo atual (ocultando-o)
        atual.classList.remove('ativo');

        // Adiciona a classe 'ativo' ao novo passo (exibindo-o)
        document.getElementById(proximoPasso).classList.add('ativo');
    });
});