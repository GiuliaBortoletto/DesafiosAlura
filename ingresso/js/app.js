let ingressos = {
    pista: 100,
    inferior: 400,
    superior: 200
};


function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidadeIngressos = parseInt(document.getElementById('qtd').value);

    if(quantidadeIngressos < 1 ) {
        alert('Deve-se informar um numero inteiro positivo!');
            return;
        
    }

    if(quantidadeIngressos > ingressos[tipoIngresso]) {
        alert('voce esta tentando comprar mais ingressos que os disponiveis');
        return;
    }
  
if(ingressos[tipoIngresso] !== undefined) {
   ingressos[tipoIngresso] -= quantidadeIngressos;
   document.getElementById(`qtd-${tipoIngresso}`).innerHTML = ingressos[tipoIngresso];

} else {
    alert('Este tipo de ingresso não esta disponivel, tente outro!');
    return;
}

    
 
}
