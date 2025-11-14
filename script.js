const selectQtd = document.getElementById("quantidade-exibida");
const tabela = document.getElementById("tabela-grupos").getElementsByTagName("tbody")[0];

const precos = document.getElementById("precos");
const porcentagem = document.getElementById("porcentagem");
const resultado = document.getElementById("resultado");
const btnAtualizar = document.getElementById("btnAtualizar");

const btnOperacao = document.getElementById("operacao");


let mensagem = document.createElement("p");
mensagem.style.color = "blue";
mensagem.style.fontWeight = "bold";


document.body.appendChild(mensagem);


function lerProdutosDaTabela() {
  const linhas = tabela.getElementsByTagName("tr");
  const lista = [];

  for (let i = 0; i < linhas.length; i++) {
    const colunas = linhas[i].getElementsByTagName("td");

    const nome = colunas[1].textContent.trim();
    const status = colunas[2].textContent.trim();

   
    const qtdTexto = colunas[3].textContent.trim().split(" ")[0];
    const qtd = Number(qtdTexto);

   
    const precoPartes = colunas[4].textContent.trim().split(" ");
    const precoString = precoPartes[1];
    const partes = precoString.split(",");
    const preco = Number(partes[0] + "." + partes[1]);

    lista.push({ nome, status, qtd, preco });
  }
  return lista;
}


function aplicarLimite() {
  const limite = Number(selectQtd.value);
  const linhas = tabela.getElementsByTagName("tr");

  for (let i = 0; i < linhas.length; i++) {
    linhas[i].style.display = i < limite ? "" : "none";
  }
}
selectQtd.addEventListener("change", aplicarLimite);
aplicarLimite();


function adicionarProduto(nome, preco, qtd, imgURL) {
  const linha = document.createElement("tr");


  const tdImg = document.createElement("td");
  const img = document.createElement("img");
  img.src = imgURL;
  img.width = 80;
  img.height = 80;
  tdImg.appendChild(img);

 
  const tdNome = document.createElement("td");
  const strong = document.createElement("strong");
  strong.textContent = nome;
  tdNome.appendChild(strong);

  
  const tdStatus = document.createElement("td");
  tdStatus.textContent = "Ativo";

  
  const tdQtd = document.createElement("td");
  tdQtd.textContent = qtd + " unidades";

 
  const tdPreco = document.createElement("td");
  tdPreco.textContent = "R$ " + preco.toFixed(2);

 
  const tdAcoes = document.createElement("td");

  const btnAdd = document.createElement("button");
  btnAdd.textContent = "Adicionar";

  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "Excluir";

  tdAcoes.appendChild(btnAdd);
  tdAcoes.appendChild(btnExcluir);

  linha.appendChild(tdImg);
  linha.appendChild(tdNome);
  linha.appendChild(tdStatus);
  linha.appendChild(tdQtd);
  linha.appendChild(tdPreco);
  linha.appendChild(tdAcoes);

  tabela.appendChild(linha);

  mensagem.textContent = "Produto adicionado com sucesso!";
}


function filtrarEstoqueBaixo() {
  const produtos = lerProdutosDaTabela();
  const linhas = tabela.getElementsByTagName("tr");

  for (let i = 0; i < produtos.length; i++) {
    linhas[i].style.display = produtos[i].qtd < 5 ? "" : "none";
  }

  mensagem.textContent = "Exibindo produtos com menos de 5 unidades.";
}

btnOperacao.addEventListener("click", filtrarEstoqueBaixo);


btnAtualizar.addEventListener("click", () => {
  const precosNumber = precos.value.split(",").map(v => Number(v.trim()));
  const porcentagemConvertida = Number(porcentagem.value);

  const valoresAtualizados = precosNumber.map(
    p => p + p * (porcentagemConvertida / 100)
  );

  resultado.textContent =
    "Os novos preços com o aumento ficaram: " + valoresAtualizados.join(", ");
});


function listarProdutos() {
  console.log("Produtos cadastrados:", lerProdutosDaTabela());
}


const btnAddProduto = document.getElementById("btnAddProduto");

btnAddProduto.addEventListener("click", () => {
  const nome = document.getElementById("novo-nome").value.trim();
  const precoTexto = document.getElementById("novo-preco").value.trim();
  const qtdTexto = document.getElementById("novo-qtd").value.trim();
  const imgURL = document.getElementById("novo-img").value.trim();

  const preco = Number(precoTexto);
  const qtd = Number(qtdTexto);

 
  if (nome === "" || imgURL === "") {
    mensagem.textContent = "Preencha todos os campos corretamente.";
    return;
  }

 
  if (precoTexto === "" || preco === 0 && precoTexto !== "0") {
    mensagem.textContent = "Preço inválido.";
    return;
  }


  if (qtdTexto === "" || qtd === 0 && qtdTexto !== "0") {
    mensagem.textContent = "Quantidade inválida.";
    return;
  }

  adicionarProduto(nome, preco, qtd, imgURL);

  mensagem.textContent = "Produto adicionado com sucesso!";

  document.getElementById("novo-nome").value = "";
  document.getElementById("novo-preco").value = "";
  document.getElementById("novo-qtd").value = "";
  document.getElementById("novo-img").value = "";
});

listarProdutos();