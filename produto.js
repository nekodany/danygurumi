/* =========================================
    DANYGURUMI — PÁGINA DE PRODUTO
========================================= */


/* =========================================
    GALERIA DE FOTOS
========================================= */

function trocarFotoProduto(caminho, botao) {
    const fotoPrincipal = document.getElementById("fotoPrincipal");

    if (!fotoPrincipal || !botao) return;

    fotoPrincipal.src = caminho;

    document.querySelectorAll(".miniatura").forEach(miniatura => {
        miniatura.classList.remove("ativa");
    });

    botao.classList.add("ativa");
}


/* =========================================
    ADICIONAR CHAVEIRO BALEIA AO CARRINHO
========================================= */

const botaoAdicionarProduto = document.querySelector("#adicionar-produto");

if (botaoAdicionarProduto) {

    botaoAdicionarProduto.addEventListener("click", function() {

        const produtoBaleia = {
            id: Date.now(),

            produto: "Chaveiro Baleia",

            imagem: "imagens/chaveiro-baleia1.jpg",

            fio: "Linha Amigurumi Chenille",

            argola: "Prata",

            tamanho: "Aproximadamente 3 cm × 7 cm",

            preco: 25.00
        };


        let carrinho = [];

        try {
            carrinho = JSON.parse(
                localStorage.getItem("carrinhoDanygurumi")
            ) || [];

        } catch (erro) {
            carrinho = [];
        }


        carrinho.push(produtoBaleia);


        localStorage.setItem(
            "carrinhoDanygurumi",
            JSON.stringify(carrinho)
        );


        if (typeof atualizarCarrinhoFlutuante === "function") {
            atualizarCarrinhoFlutuante();
        }


        const mensagem = document.querySelector(
            "#mensagem-carrinho-produto"
        );

        if (mensagem) {
            mensagem.textContent =
                "♡ Chaveiro Baleia adicionado ao carrinho!";
        }

    });

}