
/* =========================================
   DANYGURUMI — KIT TAPETE FOLHA NATALINO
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

    const opcoesModeloKit = document.querySelectorAll('input[name="modeloKit"]');
    const opcoesPresente = document.querySelectorAll('input[name="presente"]');
    const opcoesCartinha = document.querySelectorAll('input[name="cartinha"]');

    const detalhesPresente = document.getElementById("detalhesPresente");
    const campoCartinha = document.getElementById("campoCartinha");
    const mensagemCartinha = document.getElementById("mensagemCartinha");

    const precoProduto = document.getElementById("precoProduto");
    const botaoAdicionar = document.getElementById("adicionar-produto");
    const mensagemCarrinho = document.getElementById("mensagem-carrinho-produto");


    /* MODELOS DO KIT */

    const modelosKit = {
        vermelho: {
            nome: "Kit Tapete Folha Natalino Vermelho e Branco",
            preco: 480,
            imagem: "imagens/kit-tapete-folha-vermelho-natalino1.jpg",
            cor: "Vermelho e Branco"
        },

        azul: {
            nome: "Kit Tapete Folha Natalino Azul e Branco",
            preco: 480,
            imagem: "imagens/kit-tapete-folha-azul-natalino1.jpg",
            cor: "Azul e Branco"
        }
    };


    /* FUNÇÕES AUXILIARES */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    function obterModeloSelecionado() {
        const selecionado = document.querySelector(
            'input[name="modeloKit"]:checked'
        );

        if (!selecionado) return null;

        return modelosKit[selecionado.value] || null;
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoKit() {
        const modelo = obterModeloSelecionado();

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!modelo || !precoProduto) return;

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim" ? 5 : 0;

        const total = modelo.preco + adicionalPresente;

        precoProduto.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }


    /* TROCAR FOTO CONFORME A COR */

    function atualizarFotoKit() {
        const modelo = obterModeloSelecionado();

        if (!modelo) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {
            fotoPrincipal.src = modelo.imagem;
            fotoPrincipal.alt = modelo.nome + " - foto 1";
        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {
            miniatura.classList.remove("ativa");
        });

        const miniaturas = [...document.querySelectorAll(".miniatura")];

        const primeiraMiniatura = miniaturas.find(miniatura => {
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

        atualizarPrecoKit();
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

    opcoesModeloKit.forEach(opcao => {
        opcao.addEventListener("change", function () {
            atualizarPrecoKit();
            atualizarFotoKit();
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
                'input[name="modeloKit"]:checked'
            );

            const presenteSelecionado = document.querySelector(
                'input[name="presente"]:checked'
            );

            const cartinhaSelecionada = document.querySelector(
                'input[name="cartinha"]:checked'
            );

            if (!modeloSelecionado || !presenteSelecionado) {
                mostrarAviso("♡ Selecione as opções do produto.");
                return;
            }

            const modelo = modelosKit[modeloSelecionado.value];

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
            const precoFinal = modelo.preco + adicionalPresente;

            const produtoKit = {
                id: Date.now(),
                origem: "loja",
                produto: modelo.nome,
                imagem: modelo.imagem,
                preco: precoFinal,

                fio: "100% fio Barroco",
                corTapete: modelo.cor,

                quantidadePecas: 3,
                tamanhoTapetes: "2 peças de aproximadamente 80 × 57 cm cada",
                tamanhoPassadeira: "1 passadeira de aproximadamente 120 cm",
                tamanho: "2 tapetes de 80 × 57 cm e 1 passadeira de 120 cm",

                modeloKit: modeloSelecionado.value,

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

            carrinho.push(produtoKit);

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

    atualizarPrecoKit();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoKit();

})();
