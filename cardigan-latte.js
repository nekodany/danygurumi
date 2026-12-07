
/* =========================================
   DANYGURUMI — CARDIGAN LATTE
   GALERIA, PERSONALIZAÇÃO E CARRINHO
========================================= */

(function () {

    /* =========================================
       GALERIA DE FOTOS
    ========================================= */

    window.trocarFotoProduto = function (caminho, botao) {

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (!fotoPrincipal || !botao) return;

        fotoPrincipal.src = caminho;

        const imagemMiniatura = botao.querySelector("img");

        if (imagemMiniatura) {
            fotoPrincipal.alt = imagemMiniatura.alt;
        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {
            miniatura.classList.remove("ativa");
        });

        botao.classList.add("ativa");
    };


    /* =========================================
       ELEMENTOS DA PÁGINA
    ========================================= */

    const opcoesCor = document.querySelectorAll(
        'input[name="corCardiganLatte"]'
    );

    const opcoesPresente = document.querySelectorAll(
        'input[name="presente"]'
    );

    const opcoesCartinha = document.querySelectorAll(
        'input[name="cartinha"]'
    );

    const detalhesPresente = document.getElementById("detalhesPresente");
    const campoCartinha = document.getElementById("campoCartinha");
    const campoMensagemCartinha = document.getElementById("mensagemCartinha");

    const precoProduto = document.getElementById("precoProduto");
    const botaoAdicionar = document.getElementById("adicionar-produto");
    const avisoCarrinho = document.getElementById("mensagem-carrinho-produto");


    /* =========================================
       CORES DO CARDIGAN LATTE
    ========================================= */

    const coresCardigan = {

        "8176 - Off White FL": {
            nome: "8176 - Off White FL",
            imagem: "imagens/cardigan-latte-offwhite.jpg"
        },

        "8524 - Seiva FL": {
            nome: "8524 - Seiva FL",
            imagem: "imagens/cardigan-latte-seiva.jpg"
        },

        "8527 - Bola de Gude FL": {
            nome: "8527 - Bola de Gude FL",
            imagem: "imagens/cardigan-bola-de-gude.jpg"
        },

        "8758 - Menta FL": {
            nome: "8758 - Menta FL",
            imagem: "imagens/cardigan-latte-menta.jpg"
        },

        "9016 - Zebra FL": {
            nome: "9016 - Zebra FL",
            imagem: "imagens/cardigan-latte-zebra.jpg"
        },

        "9242 - Poá FL": {
            nome: "9242 - Poá FL",
            imagem: "imagens/cardigan-latte-poa.jpg"
        },

        "9520 - Merlot FL": {
            nome: "9520 - Merlot FL",
            imagem: "imagens/cardigan-latte-merlot.jpg"
        },

        "9792 - Patativa FL": {
            nome: "9792 - Patativa FL",
            imagem: "imagens/cardigan-latte-patativa.jpg"
        }

    };


    /* =========================================
       MENSAGEM DE AVISO
    ========================================= */

    function mostrarAviso(texto) {

        if (avisoCarrinho) {
            avisoCarrinho.textContent = texto;
        }

    }


    /* =========================================
       ATUALIZAR PREÇO
    ========================================= */

    function atualizarPrecoCardigan() {

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim"
                ? 5
                : 0;

        const total = 310 + adicionalPresente;

        if (precoProduto) {

            precoProduto.textContent = total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

        }

    }


    /* =========================================
       TROCAR FOTO AO ESCOLHER A COR
    ========================================= */

    function atualizarFotoCardigan() {

        const corSelecionada = document.querySelector(
            'input[name="corCardiganLatte"]:checked'
        );

        if (!corSelecionada) return;

        const cor = coresCardigan[corSelecionada.value];

        if (!cor) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {

            fotoPrincipal.src = cor.imagem;
            fotoPrincipal.alt = "Cardigan Latte - " + cor.nome;

        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {

            miniatura.classList.remove("ativa");

            const imagem = miniatura.querySelector("img");

            if (
                imagem &&
                imagem.getAttribute("src") === cor.imagem
            ) {
                miniatura.classList.add("ativa");
            }

        });

    }


    /* =========================================
       OPÇÕES DE PRESENTE
    ========================================= */

    function atualizarOpcoesPresente() {

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        const vaiSerPresente =
            presenteSelecionado &&
            presenteSelecionado.value === "sim";

        if (detalhesPresente) {
            detalhesPresente.hidden = !vaiSerPresente;
        }

        if (!vaiSerPresente) {

            const destinatarioSelecionado = document.querySelector(
                'input[name="destinatario"]:checked'
            );

            if (destinatarioSelecionado) {
                destinatarioSelecionado.checked = false;
            }

            const cartinhaNao = document.querySelector(
                'input[name="cartinha"][value="nao"]'
            );

            if (cartinhaNao) {
                cartinhaNao.checked = true;
            }

            if (campoMensagemCartinha) {
                campoMensagemCartinha.value = "";
            }

            if (campoCartinha) {
                campoCartinha.hidden = true;
            }

        }

        atualizarPrecoCardigan();

    }


    /* =========================================
       MOSTRAR CAMPO DA CARTINHA
    ========================================= */

    function atualizarCampoCartinha() {

        const cartinhaSelecionada = document.querySelector(
            'input[name="cartinha"]:checked'
        );

        const desejaCartinha =
            cartinhaSelecionada &&
            cartinhaSelecionada.value === "sim";

        if (campoCartinha) {
            campoCartinha.hidden = !desejaCartinha;
        }

        if (!desejaCartinha && campoMensagemCartinha) {
            campoMensagemCartinha.value = "";
        }

    }


    /* =========================================
       EVENTOS DAS OPÇÕES
    ========================================= */

    opcoesCor.forEach(opcao => {

        opcao.addEventListener("change", function () {
            atualizarFotoCardigan();
        });

    });


    opcoesPresente.forEach(opcao => {

        opcao.addEventListener("change", function () {
            atualizarOpcoesPresente();
        });

    });


    opcoesCartinha.forEach(opcao => {

        opcao.addEventListener("change", function () {
            atualizarCampoCartinha();
        });

    });


    /* =========================================
       ADICIONAR AO CARRINHO
    ========================================= */

    if (botaoAdicionar) {

        botaoAdicionar.addEventListener("click", function () {

            const corSelecionada = document.querySelector(
                'input[name="corCardiganLatte"]:checked'
            );

            const presenteSelecionado = document.querySelector(
                'input[name="presente"]:checked'
            );

            const cartinhaSelecionada = document.querySelector(
                'input[name="cartinha"]:checked'
            );

            if (!corSelecionada) {

                mostrarAviso("♡ Escolha a cor do seu cardigan.");
                return;

            }

            if (!presenteSelecionado) {

                mostrarAviso("♡ Informe se o pedido será para presente.");
                return;

            }

            const cor = coresCardigan[corSelecionada.value];

            if (!cor) {

                mostrarAviso("♡ Não conseguimos identificar essa cor.");
                return;

            }

            const vaiSerPresente = presenteSelecionado.value === "sim";

            let destinatario = "";
            let desejaCartinha = false;
            let textoCartinha = "";

            if (vaiSerPresente) {

                const destinatarioSelecionado = document.querySelector(
                    'input[name="destinatario"]:checked'
                );

                if (!destinatarioSelecionado) {

                    mostrarAviso(
                        "♡ Escolha se a embalagem será para menino ou menina."
                    );

                    return;

                }

                destinatario = destinatarioSelecionado.value;

                desejaCartinha =
                    cartinhaSelecionada &&
                    cartinhaSelecionada.value === "sim";

                if (desejaCartinha) {

                    textoCartinha = campoMensagemCartinha
                        ? campoMensagemCartinha.value.trim()
                        : "";

                    if (!textoCartinha) {

                        mostrarAviso("♡ Escreva a mensagem da cartinha.");

                        if (campoMensagemCartinha) {
                            campoMensagemCartinha.focus();
                        }

                        return;

                    }

                }

            }


            /* MONTAR PRODUTO */

            const adicionalPresente = vaiSerPresente ? 5 : 0;

            const precoFinal = 310 + adicionalPresente;

            const produtoCardigan = {

                id: Date.now(),

                origem: "loja",

                produto: "Cardigan Latte",

                imagem: cor.imagem,

                preco: precoFinal,

                fio: "Fio Vênus Círculo",

                corCardigan: cor.nome,

                tamanho: "Tamanho único",

                largura: "60 cm",

                comprimentoCorpo: "58 cm",

                comprimentoManga: "42 cm (da cava até o punho)",

                larguraManga: "20 cm",

                presente: vaiSerPresente ? "Sim" : "Não",

                adicionalPresente: adicionalPresente,

                adicionais: vaiSerPresente
                    ? [
                        {
                            nome: "Embalagem para presente",
                            valor: 5
                        }
                    ]
                    : [],

                destinatario: destinatario,

                cartinha: desejaCartinha ? "Sim" : "Não",

                mensagemCartinha: textoCartinha

            };


            /* SALVAR NO CARRINHO */

            let carrinho = [];

            try {

                carrinho = JSON.parse(
                    localStorage.getItem("carrinhoDanygurumi") || "[]"
                );

                if (!Array.isArray(carrinho)) {
                    carrinho = [];
                }

            } catch (erro) {

                carrinho = [];

            }

            carrinho.push(produtoCardigan);

            try {

                localStorage.setItem(
                    "carrinhoDanygurumi",
                    JSON.stringify(carrinho)
                );

            } catch (erro) {

                mostrarAviso(
                    "♡ Não foi possível salvar o produto. Tente novamente."
                );

                return;

            }


            /* ATUALIZAR CARRINHO FLUTUANTE */

            document.dispatchEvent(
                new Event("carrinhoAtualizado")
            );

            if (typeof window.atualizarCarrinhoFlutuante === "function") {
                window.atualizarCarrinhoFlutuante();
            }


            /* CONFIRMAR ADIÇÃO */

            mostrarAviso("♡ Cardigan Latte adicionado ao carrinho com sucesso!");

        });

    }


    /* =========================================
       INICIALIZAÇÃO
    ========================================= */

    atualizarPrecoCardigan();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoCardigan();

    console.log("Danygurumi: página do Cardigan Latte carregada!");

})();
