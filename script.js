document.getElementById("titulo").innerText = "Meu primeiro site com JavaScript";

let apresentacao = document.getElementById("apresentaçao");

apresentacao.innerText = "Estou evoluindo 1% a cada dia 🚀";

let mensagem = document.getElementById("mensagem");

let botao = document.getElementById("botaoProjetos");

function abrirProjetos() {
   if ("Ver meus projetos →" === botao.innerText){
    botao.innerText = "Você clicou no botão!";
    mensagem.innerText = `Aqui estão meus projetos! 🚀`;
    botao.style.backgroundColor = "blue";
    botao.style.color = "white";
    botao.style.fontSize = "20px";

   }
   else {
    botao.innerText = "Ver meus projetos →";
    mensagem.innerText = "";
    botao.style.backgroundColor = "black";
    botao.style.color = "white";
    botao.style.fontSize = "";
   }

  

 

}

botao.addEventListener("click", abrirProjetos);

