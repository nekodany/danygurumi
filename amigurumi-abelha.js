
/* =========================================
   DANYGURUMI — AMIGURUMI ABELHA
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

    const opcoesModeloAbelha = document.querySelectorAll(
        'input[name="modeloAbelha"]'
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

    const modelosAbelha = {
        amarela: {
            nome: "Amigurumi Abelha Amarela e Preta",
            preco: 130,
            imagem: "imagens/amigurumi-abelha1.jpg",
            cor: "Amarela e Preta"
        },

        rosa: {
            nome: "Amigurumi Abelha Rosa e Branca",
            preco: 130,
            imagem: "imagens/amigurumi-abelha-rosa1.jpg",
            cor: "Rosa e Branca"
        }
    };


    /* AVISOS */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoAbelha() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloAbelha"]:checked'
        );

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!modeloSelecionado || !precoProduto) return;

        const modelo = modelosAbelha[modeloSelecionado.value];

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


    /* TROCAR FOTO DO MODELO */

    function atualizarFotoAbelha() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloAbelha"]:checked'
        );

        if (!modeloSelecionado) return;

        const modelo = modelosAbelha[modeloSelecionado.value];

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

        atualizarPrecoAbelha();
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


    /* EVENTOS DAS OPÇÕES */

    opcoesModeloAbelha.forEach(opcao => {
        opcao.addEventListener("change", () => {
            atualizarPrecoAbelha();
            atualizarFotoAbelha();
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
                'input[name="modeloAbelha"]:checked'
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

            const modelo = modelosAbelha[modeloSelecionado.value];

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
                        "♡ Escolha se a embalagem será para menino, menina ou neutro."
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

            const produtoAbelha = {
                id: Date.now(),
                origem: "loja",
                produto: modelo.nome,
                imagem: modelo.imagem,
                preco: precoFinal,

                fio: "Fio Amigurumi Chenille da Círculo",
                corPetalas: modelo.cor,
                corMiolo: "Não se aplica",
                argola: "Não se aplica",
                tamanho: "Aproximadamente 17 a 20 cm de comprimento e 13 a 15 cm de altura com as asas",

                modeloAbelha: modeloSelecionado.value,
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

            carrinho.push(produtoAbelha);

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

    atualizarPrecoAbelha();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();

})();
