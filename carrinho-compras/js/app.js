let listaProdutos = [];
let total = 0;
document.getElementById('valor-total').textContent = 'R$0';
document.getElementById('lista-produtos').innerHTML = '';

function adicionar() {
    let produtos = document.getElementById('produto').value;
    let quantidade = document.getElementById('quantidade').value;
    let nomeProduto = produtos.split('-')[0];
    let preco = parseFloat(produtos.split('R$')[1]);

    if (quantidade <= 0) {
        alert("Você deve informar a quantidade do item desejado");
        return;
    } else

    if(quantidade > 1) {
    preco = quantidade * preco;
 }


 total += preco;
   
    listaProdutos.push(` <section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
  </section>`);  
    
    document.getElementById('lista-produtos').innerHTML = listaProdutos.join('');
    document.getElementById('valor-total').innerHTML = ` R$${total}`;
}


function limpar() {
 listaProdutos = [];
 preco = 0;
 total = 0;
 document.getElementById('lista-produtos').innerHTML = '';
 document.getElementById('valor-total').textContent = 'R$0';
 document.getElementById('quantidade').value = '';
}