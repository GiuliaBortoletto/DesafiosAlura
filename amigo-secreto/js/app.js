let amigos = [];

function adicionar() {
    let amigo = document.getElementById('nome-amigo');
    let lista = document.getElementById('lista-amigos');

    //transforma o nome escrito em letras maiusculas assim não sendo possivel adicionar o mesmo nome mesclando as letras
    let nomeMaiusculo = amigo.value.toUpperCase();

//verifica se o amigo ja esta na lista do sorteio
    if(amigos.includes(nomeMaiusculo)) {
        alert('Voce ja adicionou este amigo a lista!');
        return;
     }
   
  //adiciona amigo a lista do sorteio
    amigos.push(nomeMaiusculo);

    

    //se o amigo não estiver escrito pede para escrever algo
    if (amigo.value == ''){
        alert('Você deve adicionar o nome do seu amigo!');
        return;
    }

//se a lista estiver vazia adiciona o amigo, se ja contiver um amigo adiciona todos os amigos seguidos de virgula e o novo amigo.
    if (lista.textContent == '') {
        lista.textContent = amigo.value;
    } else {
        lista.textContent = lista.textContent + ', ' + amigo.value;
    }

//limpa campo de adicionar amigo depois que adicionado o amigo
    amigo.value = '';

    
}

function sortear() {

    //se o tamanho da lista amigos for menor que 4 pede para adicionar a quantidade de amigos restante
    if(amigos.length < 4){
        alert (`Para começar o sorteio precisamos de no minimo 4 participantes! Adicione mais ${ 4 - amigos.length}`)
        return;
    }

    // chama a função para embaralhar a lista
    embaralhar(amigos);

    //cria variavel sorteio para lista do sorteio
    let sorteio = document.getElementById('lista-sorteio');

    //enquanto i for menor que o numero de amigos, se i for o ultimo da lista, adiciona no html que o ultimo amigo, sorteou o amigo 0.
    for (let i = 0; i < amigos.length; i++) {
        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[0] + '<br/>';
        } else {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[i + 1] + '<br/>';
        }
    }
}
//função que embaralha os nomes da lista
function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}
//função que limpa os campos
function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
    document.getElementById('nome-amigo').value = '';
}