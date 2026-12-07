
/* =========================================
    DANYGURUMI — CARDIGAN DE CROCHÊ 2 CORES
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

    const opcoesModeloCardigan = document.querySelectorAll(
        'input[name="modeloCardigan"]'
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
        MODELOS DO CARDIGAN
    ========================================= */

    const modelosCardigan = {

        rosa: {
            nome: "Cardigan de Crochê 2 Cores - Rosa",
            preco: 620,
            imagem: "imagens/cardigan-rosa-2cores.jpg",
            cor: "Rosa"
        },

        verde: {
            nome: "Cardigan de Crochê 2 Cores - Verde",
            preco: 620,
            imagem: "imagens/cardigan-verde-2cores.jpg",
            cor: "Verde"
        },

        preto: {
            nome: "Cardigan de Crochê 2 Cores - Preto",
            preco: 620,
            imagem: "imagens/cardigan-preto-2cores.jpg",
            cor: "Preto"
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

        const total =  620 + adicionalPresente;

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

        const modeloSelecionado = document.querySelector(
            'input[name="modeloCardigan"]:checked'
        );

        if (!modeloSelecionado) return;

        const modelo = modelosCardigan[modeloSelecionado.value];

        if (!modelo) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {

            fotoPrincipal.src = modelo.imagem;
            fotoPrincipal.alt = modelo.nome;

        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {

            miniatura.classList.remove("ativa");

            const imagem = miniatura.querySelector("img");

            if (
                imagem &&
                imagem.getAttribute("src") === modelo.imagem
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

    opcoesModeloCardigan.forEach(opcao => {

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

            const modeloSelecionado = document.querySelector(
                'input[name="modeloCardigan"]:checked'
            );

            const presenteSelecionado = document.querySelector(
                'input[name="presente"]:checked'
            );

            const cartinhaSelecionada = document.querySelector(
                'input[name="cartinha"]:checked'
            );

            if (!modeloSelecionado) {

                mostrarAviso("♡ Escolha a cor do seu cardigan.");
                return;

            }

            if (!presenteSelecionado) {

                mostrarAviso("♡ Informe se o pedido será para presente.");
                return;

            }

            const modelo = modelosCardigan[modeloSelecionado.value];

            if (!modelo) {

                mostrarAviso("♡ Não conseguimos identificar esse modelo.");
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

            const precoFinal = modelo.preco + adicionalPresente;

            const produtoCardigan = {

                id: Date.now(),

                origem: "loja",

                produto: modelo.nome,

                imagem: modelo.imagem,

                preco: precoFinal,

                fio: "Fio Charme Círculo",

                corCardigan: modelo.cor,

                quantidadeCores: 2,

                tamanho: "Tamanho único M-G, veste do 38 ao 42",

                modeloCardigan: modeloSelecionado.value,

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

            mostrarAviso("♡ Cardigan adicionado ao carrinho com sucesso!");

        });

    }


    /* =========================================
        INICIALIZAÇÃO
    ========================================= */

    atualizarPrecoCardigan();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoCardigan();

    console.log("Danygurumi: página do cardigan carregada!");

})();
