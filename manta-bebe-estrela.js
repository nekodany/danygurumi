
/* =========================================
   DANYGURUMI — MANTA DE BEBÊ ESTRELA
========================================= */

(function () {

    /* GALERIA DE FOTOS */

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


    /* ELEMENTOS DA PÁGINA */

    const opcoesCorManta = document.querySelectorAll('input[name="corManta"]');
    const opcoesPresente = document.querySelectorAll('input[name="presente"]');
    const opcoesCartinha = document.querySelectorAll('input[name="cartinha"]');

    const detalhesPresente = document.getElementById("detalhesPresente");
    const campoCartinha = document.getElementById("campoCartinha");
    const mensagemCartinha = document.getElementById("mensagemCartinha");

    const precoProduto = document.getElementById("precoProduto");
    const botaoAdicionar = document.getElementById("adicionar-produto");
    const mensagemCarrinho = document.getElementById("mensagem-carrinho-produto");


    /* CORES E IMAGENS */

    const coresManta = {
        azul: {
            nome: "Manta de Bebê Estrela - Azul",
            cor: "Azul",
            preco: 265,
            imagem: "imagens/manta-bebe-azul.jpg"
        },

        rosa: {
            nome: "Manta de Bebê Estrela - Rosa",
            cor: "Rosa",
            preco: 265,
            imagem: "imagens/manta-bebe-rosa.jpg"
        },

        verde: {
            nome: "Manta de Bebê Estrela - Verde",
            cor: "Verde",
            preco: 265,
            imagem: "imagens/manta-bebe-verde.jpg"
        },

        amarelo: {
            nome: "Manta de Bebê Estrela - Amarelo",
            cor: "Amarelo",
            preco: 265,
            imagem: "imagens/manta-bebe-amarelo.jpg"
        }
    };


    /* FUNÇÕES AUXILIARES */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    function obterMantaSelecionada() {
        const corSelecionada = document.querySelector(
            'input[name="corManta"]:checked'
        );

        if (!corSelecionada) return null;

        return coresManta[corSelecionada.value] || null;
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoManta() {
        const manta = obterMantaSelecionada();

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!manta || !precoProduto) return;

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim" ? 5 : 0;

        const total = manta.preco + adicionalPresente;

        precoProduto.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }


    /* TROCAR FOTO CONFORME A COR */

    function atualizarFotoManta() {
        const manta = obterMantaSelecionada();

        if (!manta) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {
            fotoPrincipal.src = manta.imagem;
            fotoPrincipal.alt = manta.nome;
        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {
            miniatura.classList.remove("ativa");
        });

        const primeiraMiniatura = [...document.querySelectorAll(".miniatura")]
            .find(miniatura => {
                const imagem = miniatura.querySelector("img");

                return imagem &&
                    imagem.getAttribute("src") === manta.imagem;
            });

        if (primeiraMiniatura) {
            primeiraMiniatura.classList.add("ativa");
        }
    }


    /* OPÇÕES DE PRESENTE */

    function atualizarOpcoesPresente() {
        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        const vaiSerPresente =
            presenteSelecionado && presenteSelecionado.value === "sim";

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

            if (mensagemCartinha) {
                mensagemCartinha.value = "";
            }

            if (campoCartinha) {
                campoCartinha.hidden = true;
            }
        }

        atualizarPrecoManta();
    }


    /* CAMPO DA CARTINHA */

    function atualizarCampoCartinha() {
        const cartinhaSelecionada = document.querySelector(
            'input[name="cartinha"]:checked'
        );

        const desejaCartinha =
            cartinhaSelecionada && cartinhaSelecionada.value === "sim";

        if (campoCartinha) {
            campoCartinha.hidden = !desejaCartinha;
        }

        if (!desejaCartinha && mensagemCartinha) {
            mensagemCartinha.value = "";
        }
    }


    /* EVENTOS DAS OPÇÕES */

    opcoesCorManta.forEach(opcao => {
        opcao.addEventListener("change", function () {
            atualizarFotoManta();
            atualizarPrecoManta();
        });
    });

    opcoesPresente.forEach(opcao => {
        opcao.addEventListener("change", atualizarOpcoesPresente);
    });

    opcoesCartinha.forEach(opcao => {
        opcao.addEventListener("change", atualizarCampoCartinha);
    });


    /* ADICIONAR AO CARRINHO */

    if (botaoAdicionar) {
        botaoAdicionar.addEventListener("click", function () {

            const corSelecionada = document.querySelector(
                'input[name="corManta"]:checked'
            );

            const presenteSelecionado = document.querySelector(
                'input[name="presente"]:checked'
            );

            const cartinhaSelecionada = document.querySelector(
                'input[name="cartinha"]:checked'
            );

            if (!corSelecionada || !presenteSelecionado) {
                mostrarAviso("♡ Selecione as opções do produto.");
                return;
            }

            const manta = coresManta[corSelecionada.value];

            if (!manta) return;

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
                    cartinhaSelecionada && cartinhaSelecionada.value === "sim";

                if (desejaCartinha) {
                    textoCartinha = mensagemCartinha
                        ? mensagemCartinha.value.trim()
                        : "";

                    if (!textoCartinha) {
                        mostrarAviso("♡ Escreva a mensagem da cartinha.");

                        if (mensagemCartinha) {
                            mensagemCartinha.focus();
                        }

                        return;
                    }
                }
            }

            const adicionalPresente = vaiSerPresente ? 5 : 0;
            const precoFinal = manta.preco + adicionalPresente;

            const produtoManta = {
                id: Date.now(),
                origem: "loja",
                produto: manta.nome,
                imagem: manta.imagem,
                preco: precoFinal,

                fio: "Fio Mais Bebê Soft Círculo",
                corManta: manta.cor,
                tamanho: "Aproximadamente 1 metro de diâmetro",
                formato: "Estrela",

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

            carrinho.push(produtoManta);

            localStorage.setItem(
                "carrinhoDanygurumi",
                JSON.stringify(carrinho)
            );

            document.dispatchEvent(new Event("carrinhoAtualizado"));

            if (typeof window.atualizarCarrinhoFlutuante === "function") {
                window.atualizarCarrinhoFlutuante();
            }

            mostrarAviso("♡ Produto adicionado ao carrinho!");
        });
    }


    /* INICIALIZAÇÃO */

    atualizarPrecoManta();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoManta();

})();
