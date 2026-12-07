
// =========================================
// DANYGURUMI — BOLSA TOTE ARTESANAL
// GALERIA, PERSONALIZAÇÃO E CARRINHO
// =========================================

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

    const opcoesCorBolsa = document.querySelectorAll(
        'input[name="corBolsa"]'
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
       MENSAGEM DE AVISO
    ========================================= */

    function mostrarAviso(texto) {

        if (avisoCarrinho) {
            avisoCarrinho.textContent = texto;
        }

    }


    /* =========================================
       CORES E IMAGENS DA BOLSA
    ========================================= */

    const coresBolsa = {

        offwhite: {
            nome: "Bolsa Tote Artesanal - Off-White",
            cor: "Off-White",
            preco: 189.90,
            imagem: "imagens/bolsa-tote-offwhite.jpg"
        },

        bordo: {
            nome: "Bolsa Tote Artesanal - Bordô",
            cor: "Bordô",
            preco: 189.90,
            imagem: "imagens/bolsa-tote-bordo.jpg"
        },

        camel: {
            nome: "Bolsa Tote Artesanal - Camel",
            cor: "Camel",
            preco: 189.90,
            imagem: "imagens/bolsa-tote-camel.jpg"
        },

        musgo: {
            nome: "Bolsa Tote Artesanal - Verde Musgo",
            cor: "Verde Musgo",
            preco: 189.90,
            imagem: "imagens/bolsa-tote-musgo.jpg"
        },

        marinho: {
            nome: "Bolsa Tote Artesanal - Azul Marinho",
            cor: "Azul Marinho",
            preco: 189.90,
            imagem: "imagens/bolsa-tote-marinho.jpg"
        }

    };


    /* =========================================
       ATUALIZAR PREÇO
    ========================================= */

    function atualizarPrecoBolsa() {

        const corSelecionada = document.querySelector(
            'input[name="corBolsa"]:checked'
        );

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!corSelecionada) return;

        const bolsa = coresBolsa[corSelecionada.value];

        if (!bolsa) return;

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim"
                ? 5
                : 0;

        const total = bolsa.preco + adicionalPresente;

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

    function atualizarFotoBolsa() {

        const corSelecionada = document.querySelector(
            'input[name="corBolsa"]:checked'
        );

        if (!corSelecionada) return;

        const bolsa = coresBolsa[corSelecionada.value];

        if (!bolsa) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {

            fotoPrincipal.src = bolsa.imagem;
            fotoPrincipal.alt = bolsa.nome;

        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {

            miniatura.classList.remove("ativa");

            const imagem = miniatura.querySelector("img");

            if (
                imagem &&
                imagem.getAttribute("src") === bolsa.imagem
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

        atualizarPrecoBolsa();

    }


    /* =========================================
       CAMPO DA CARTINHA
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

    opcoesCorBolsa.forEach(opcao => {

        opcao.addEventListener("change", function () {
            atualizarFotoBolsa();
            atualizarPrecoBolsa();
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
                'input[name="corBolsa"]:checked'
            );

            const presenteSelecionado = document.querySelector(
                'input[name="presente"]:checked'
            );

            const cartinhaSelecionada = document.querySelector(
                'input[name="cartinha"]:checked'
            );

            if (!corSelecionada) {

                mostrarAviso("♡ Escolha a cor da sua bolsa.");
                return;

            }

            if (!presenteSelecionado) {

                mostrarAviso("♡ Informe se o pedido será para presente.");
                return;

            }

            const bolsa = coresBolsa[corSelecionada.value];

            if (!bolsa) {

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

            const precoFinal = bolsa.preco + adicionalPresente;

            const produtoBolsa = {

                id: Date.now(),

                origem: "loja",

                produto: bolsa.nome,

                imagem: bolsa.imagem,

                preco: precoFinal,

                material: "Fio de poliéster acetinado",

                corBolsa: bolsa.cor,

                tamanho: "30 x 36 cm",

                comprimentoAlca: "110 cm",

                brinde: "1 chaveiro artesanal surpresa",

                valorBrinde: 0,

                presente: vaiSerPresente ? "Sim" : "Não",

                adicionalPresente: adicionalPresente,

                adicionais: [
                    {
                        nome: "Chaveiro artesanal surpresa (brinde de lançamento)",
                        valor: 0
                    },

                    ...(vaiSerPresente
                        ? [
                            {
                                nome: "Embalagem para presente",
                                valor: 5
                            }
                        ]
                        : [])
                ],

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

            carrinho.push(produtoBolsa);

            try {

                localStorage.setItem(
                    "carrinhoDanygurumi",
                    JSON.stringify(carrinho)
                );

            } catch (erro) {

                mostrarAviso(
                    "♡ Não foi possível salvar a bolsa. Tente novamente."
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


            /* CONFIRMAÇÃO */

            mostrarAviso(
                "♡ Bolsa adicionada ao carrinho com seu chaveiro surpresa grátis!"
            );

        });

    }


    /* =========================================
        INICIALIZAÇÃO
    ========================================= */

    atualizarPrecoBolsa();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoBolsa();

    console.log("Danygurumi: página da Bolsa Tote carregada!");

})();
