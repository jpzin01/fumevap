function pagarPix(produto, preco){
  document.getElementById('pixModal').style.display='block';
  document.getElementById('produtoNome').innerText='Produto: '+produto;
  document.getElementById('produtoPreco').innerText='Preço: R$ '+preco.toFixed(2);
}
function fecharModal(){document.getElementById('pixModal').style.display='none';}
