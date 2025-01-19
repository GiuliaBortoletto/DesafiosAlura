
function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
     let de = parseInt(document.getElementById('de').value);
     let ate = parseInt(document.getElementById('ate').value);

     if(ate < de) { // se o numero maximo for menor que o numero minimo, alerta
        alert('Você esta tentando informar um numero minimo maior que o numero maximo, cuidado!');
        return; // quebra o loop
     }

     if (quantidade > (ate - de + 1)) {
        alert ('A quantidade de numeros é maior que os numeros a serem sorteados');
        return;
     }

 let sorteados = [];
 let numero;

 for (let i = 0; i < quantidade; i++) {

     numero = gerarNumeroAleatorio(de, ate);

 while(sorteados.includes(numero)) {
    numero = gerarNumeroAleatorio(de,ate);
 }

     sorteados.push(numero);
 } 

 document.getElementById('resultado').innerHTML = ` <label class="texto__paragrafo">Números sorteados:${sorteados}</label>`;

 alterarStatusBotao();
}

function gerarNumeroAleatorio (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function alterarStatusBotao() {
   
    let botao = document.getElementById('btn-reiniciar');
        if (botao.classList.contains('container__botao-desabilitado')) {  //se o botão estiver estilizado desabilitado
            botao.classList.remove('container__botao-desabilitado');        // remove a estilização desabilitada
            botao.classList.add('container__botao');                        //adiciona a estilização habilitada
            botao.disabled = false;                                          //habilita o botão
        } else {
            botao.classList.remove('container__botao');                      //operação inversa
            botao.classList.add('container__botao-desabilitado');
            botao.disabled = true;
        }
}

function reiniciar() {
    document.getElementById('resultado').innerHTML = ' <label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('quantidade').value = '';
    alterarStatusBotao();
}
