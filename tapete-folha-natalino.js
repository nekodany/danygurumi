
/* =========================================
   DANYGURUMI — TAPETE FOLHA NATALINO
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

    const opcoesModeloTapete = document.querySelectorAll(
        'input[name="modeloTapete"]'
    );

    const opcoesPresente = document.querySelectorAll(
        'input[name="presente"]'
    );

    const opcoesCartinha = document.querySelectorAll(
        'input[name="cartinha"]'
    );

    const detalhesPresente = document.getElementById("detalhesPresente");
    const campoCartinha = document.getElementById("campoCartinha");
    const mensagemCartinha = document.getElementById("mensagemCartinha");

    const precoProduto = document.getElementById("precoProduto");
    const botaoAdicionar = document.getElementById("adicionar-produto");
    const mensagemCarrinho = document.getElementById("mensagem-carrinho-produto");


    /* MODELOS */

    const modelosTapete = {
        vermelho: {
            nome: "Tapete Folha Natalino Vermelho e Branco",
            preco: 180,
            imagem: "imagens/tapete-folha-vermelho-natalino1.jpg",
            cor: "Vermelho e Branco"
        },

        azul: {
            nome: "Tapete Folha Natalino Azul e Branco",
            preco: 180,
            imagem: "imagens/tapete-folha-azul-natalino1.jpg",
            cor: "Azul e Branco"
        }
    };


    /* AVISOS */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoTapete() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloTapete"]:checked'
        );

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!modeloSelecionado || !precoProduto) return;

        const modelo = modelosTapete[modeloSelecionado.value];

        if (!modelo) return;

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim"
                ? 5
                : 0;

        const total = modelo.preco + adicionalPresente;

        precoProduto.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }


    /* TROCAR FOTO QUANDO ESCOLHER A COR */

    function atualizarFotoTapete() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloTapete"]:checked'
        );

        if (!modeloSelecionado) return;

        const modelo = modelosTapete[modeloSelecionado.value];

        if (!modelo) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {
            fotoPrincipal.src = modelo.imagem;
            fotoPrincipal.alt = modelo.nome;
        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {
            miniatura.classList.remove("ativa");
        });

        const primeiraMiniatura = [...document.querySelectorAll(".miniatura")]
            .find(miniatura => {
                const imagem = miniatura.querySelector("img");

                return imagem &&
                    imagem.getAttribute("src") === modelo.imagem;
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

        atualizarPrecoTapete();
    }


    /* CAMPO DA CARTINHA */

    function atualizarCampoCartinha() {
        const cartinhaSelecionada = document.querySelector(
            'input[name="cartinha"]:checked'
        );

        if (campoCartinha) {
            campoCartinha.hidden = !(
                cartinhaSelecionada &&
                cartinhaSelecionada.value === "sim"
            );
        }

        if (
            cartinhaSelecionada &&
            cartinhaSelecionada.value !== "sim" &&
            mensagemCartinha
        ) {
            mensagemCartinha.value = "";
        }
    }


    /* EVENTOS DAS OPÇÕES */

    opcoesModeloTapete.forEach(opcao => {
        opcao.addEventListener("change", () => {
            atualizarPrecoTapete();
            atualizarFotoTapete();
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

            const modeloSelecionado = document.querySelector(
                'input[name="modeloTapete"]:checked'
            );

            const presenteSelecionado = document.querySelector(
                'input[name="presente"]:checked'
            );

            const cartinhaSelecionada = document.querySelector(
                'input[name="cartinha"]:checked'
            );

            if (!modeloSelecionado || !presenteSelecionado) {
                mostrarAviso("♡ Escolha as opções do produto.");
                return;
            }

            const modelo = modelosTapete[modeloSelecionado.value];

            if (!modelo) return;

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
            const precoFinal = modelo.preco + adicionalPresente;

            const produtoTapete = {
                id: Date.now(),
                origem: "loja",
                produto: modelo.nome,
                imagem: modelo.imagem,
                preco: precoFinal,

                fio: "100% fio Barroco",
                corTapete: modelo.cor,
                tamanho: "Aproximadamente 80 cm de diâmetro",
                formato: "Redondo",
                uso: "Pode ser usado como tapete ou centro de mesa",

                modeloTapete: modeloSelecionado.value,

                presente: vaiSerPresente ? "Sim" : "Não",
                adicionalPresente: adicionalPresente,

                adicionais: vaiSerPresente
                    ? [{
                        nome: "Embalagem para presente",
                        valor: 5
                    }]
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

            carrinho.push(produtoTapete);

            localStorage.setItem(
                "carrinhoDanygurumi",
                JSON.stringify(carrinho)
            );

            document.dispatchEvent(
                new Event("carrinhoAtualizado")
            );

            if (typeof window.atualizarCarrinhoFlutuante === "function") {
                window.atualizarCarrinhoFlutuante();
            }

            mostrarAviso("♡ Produto adicionado ao carrinho!");
        });
    }


    /* INICIALIZAÇÃO */

    atualizarPrecoTapete();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoTapete();

})();
