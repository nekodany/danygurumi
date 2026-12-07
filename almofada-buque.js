
/* =========================================
   DANYGURUMI — ALMOFADA AMIGURUMI BUQUÊ
========================================= */

(function () {

    /* GALERIA DE FOTOS */

    window.trocarFotoProduto = function (caminho, botao) {
        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (!fotoPrincipal || !botao) return;

        fotoPrincipal.src = caminho;

        document.querySelectorAll(".miniatura").forEach(miniatura => {
            miniatura.classList.remove("ativa");
        });

        botao.classList.add("ativa");
    };


    /* ELEMENTOS DA PÁGINA */

    const opcoesModelo = document.querySelectorAll('input[name="modeloBuque"]');
    const opcoesPresente = document.querySelectorAll('input[name="presente"]');
    const opcoesCartinha = document.querySelectorAll('input[name="cartinha"]');

    const detalhesPresente = document.getElementById("detalhesPresente");
    const campoCartinha = document.getElementById("campoCartinha");
    const mensagemCartinha = document.getElementById("mensagemCartinha");

    const precoProduto = document.getElementById("precoProduto");
    const botaoAdicionar = document.getElementById("adicionar-produto");
    const mensagemCarrinho = document.getElementById("mensagem-carrinho-produto");


    /* MODELOS */

    const modelosBuque = {
        rosas: {
            nome: "Almofada Amigurumi Buquê de Rosas",
            preco: 120,
            imagem: "imagens/amigurumi-buque-rosas1.jpg"
        },

        girassol: {
            nome: "Almofada Amigurumi Buquê de Girassóis",
            preco: 130,
            imagem: "imagens/amigurumi-buque-girassol1.jpg"
        }
    };


    /* AVISOS */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoBuque() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloBuque"]:checked'
        );

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!modeloSelecionado || !precoProduto) return;

        const modelo = modelosBuque[modeloSelecionado.value];

        if (!modelo) return;

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim" ? 5 : 0;

        const total = modelo.preco + adicionalPresente;

        precoProduto.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }


    /* TROCAR FOTO DO MODELO */

    function atualizarFotoModelo() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloBuque"]:checked'
        );

        if (!modeloSelecionado) return;

        const modelo = modelosBuque[modeloSelecionado.value];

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

            const opcaoSemCartinha = document.querySelector(
                'input[name="cartinha"][value="nao"]'
            );

            if (opcaoSemCartinha) {
                opcaoSemCartinha.checked = true;
            }

            if (mensagemCartinha) {
                mensagemCartinha.value = "";
            }

            if (campoCartinha) {
                campoCartinha.hidden = true;
            }
        }

        atualizarPrecoBuque();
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
    }


    /* EVENTOS */

    opcoesModelo.forEach(opcao => {
        opcao.addEventListener("change", () => {
            atualizarPrecoBuque();
            atualizarFotoModelo();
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
                'input[name="modeloBuque"]:checked'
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

            const modelo = modelosBuque[modeloSelecionado.value];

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

            const produtoBuque = {
                id: Date.now(),
                origem: "loja",
                produto: modelo.nome,
                imagem: modelo.imagem,
                preco: precoFinal,

                fio: "Fio Amigurumi",
                corPetalas: modeloSelecionado.value === "rosas"
                    ? "Buquê de rosas"
                    : "Buquê de girassóis",

                corMiolo: "Não se aplica",
                argola: "Não se aplica",
                tamanho: "Aproximadamente 7 cm × 8 cm",

                modeloBuque: modeloSelecionado.value,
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

            carrinho.push(produtoBuque);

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

    atualizarPrecoBuque();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();

})();
