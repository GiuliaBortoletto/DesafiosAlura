let contador = 1;

function alterarStatus(id) {
 let jogoSelecionado = document.getElementById(`game-${id}`);
 let imagemJogo = jogoSelecionado.querySelector('.dashboard__item__img');
 let botaoAluguel = jogoSelecionado.querySelector('.dashboard__item__button');
 let nomeJogo = jogoSelecionado.querySelector('.dashboard__item__name');
 

 if (imagemJogo.classList.contains('dashboard__item__img--rented')) {
    if(confirm(`Você tem certeza que deseja devolver o jogo ${nomeJogo.textContent}?`)) {
        imagemJogo.classList.remove('dashboard__item__img--rented');
        botaoAluguel.classList.remove('dashboard__item__button--return');
        botaoAluguel.textContent = 'Alugar';
        contador--;

    }

 } else {
    imagemJogo.classList.add('dashboard__item__img--rented');
    botaoAluguel.classList.add('dashboard__item__button--return');
    botaoAluguel.textContent = 'Devolver';
    contador++;

   
   
 }
 console.log(contador);

}