
/* =========================================
   DANYGURUMI — ALMOFADA AMIGURUMI DE FLOR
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

    const opcoesCorFlor = document.querySelectorAll('input[name="corFlor"]');
    const opcoesPresente = document.querySelectorAll('input[name="presente"]');
    const opcoesCartinha = document.querySelectorAll('input[name="cartinha"]');

    const detalhesPresente = document.getElementById("detalhesPresente");
    const campoCartinha = document.getElementById("campoCartinha");
    const mensagemCartinha = document.getElementById("mensagemCartinha");

    const campoCorPersonalizada = document.getElementById("campoCorPersonalizada");
    const nomeCorPersonalizada = document.getElementById("nomeCorPersonalizada");

    const precoProduto = document.getElementById("precoProduto");
    const botaoAdicionar = document.getElementById("adicionar-produto");
    const mensagemCarrinho = document.getElementById("mensagem-carrinho-produto");


    /* CORES E IMAGENS */

    const coresFlor = {
        azul: {
            nome: "Almofada Amigurumi Flor - Azul",
            cor: "Azul",
            preco: 179.99,
            imagem: "imagens/amigurumi-flor-azul.jpg"
        },

        chiclete: {
            nome: "Almofada Amigurumi Flor - Rosa Chiclete",
            cor: "Rosa Chiclete",
            preco: 179.99,
            imagem: "imagens/amigurumi-flor-chiclete.jpg"
        },

        mostarda: {
            nome: "Almofada Amigurumi Flor - Mostarda",
            cor: "Mostarda",
            preco: 179.99,
            imagem: "imagens/amigurumi-flor-mostarda.jpg"
        },

        "preto-pitaya": {
            nome: "Almofada Amigurumi Flor - Pétalas Pitaya e Miolo Preto",
            cor: "Pétalas Pitaya + Miolo Preto",
            preco: 179.99,
            imagem: "imagens/amigurumi-flor-preto-pitaya.jpg"
        },

        hortensia: {
            nome: "Almofada Amigurumi Flor - Hortênsia",
            cor: "Hortênsia",
            preco: 179.99,
            imagem: "imagens/amigurumi-flor-hortensia.jpg"
        }
    };


    /* FUNÇÕES AUXILIARES */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    function obterCorSelecionada() {
        const selecionada = document.querySelector(
            'input[name="corFlor"]:checked'
        );

        return selecionada || null;
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoFlor() {
        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        const adicionalPresente =
            presenteSelecionado && presenteSelecionado.value === "sim" ? 5 : 0;

        const total = 179.99 + adicionalPresente;

        if (precoProduto) {
            precoProduto.textContent = total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
        }
    }


    /* TROCAR FOTO CONFORME A COR */

    function atualizarFotoFlor() {
        const corSelecionada = obterCorSelecionada();

        if (!corSelecionada) return;

        const flor = coresFlor[corSelecionada.value];

        if (!flor) return;

        const fotoPrincipal = document.getElementById("fotoPrincipal");

        if (fotoPrincipal) {
            fotoPrincipal.src = flor.imagem;
            fotoPrincipal.alt = flor.nome;
        }

        document.querySelectorAll(".miniatura").forEach(miniatura => {
            miniatura.classList.remove("ativa");
        });

        const miniaturas = [...document.querySelectorAll(".miniatura")];

        const miniaturaSelecionada = miniaturas.find(miniatura => {
            const imagem = miniatura.querySelector("img");

            return imagem &&
                imagem.getAttribute("src") === flor.imagem;
        });

        if (miniaturaSelecionada) {
            miniaturaSelecionada.classList.add("ativa");
        }
    }


    /* CAMPO DE COR PERSONALIZADA */

    function atualizarCorPersonalizada() {
        const corSelecionada = obterCorSelecionada();

        const personalizada =
            corSelecionada && corSelecionada.value === "personalizada";

        if (campoCorPersonalizada) {
            campoCorPersonalizada.hidden = !personalizada;
        }

        if (!personalizada && nomeCorPersonalizada) {
            nomeCorPersonalizada.value = "";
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

        atualizarPrecoFlor();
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

    opcoesCorFlor.forEach(opcao => {
        opcao.addEventListener("change", function () {
            atualizarFotoFlor();
            atualizarCorPersonalizada();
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

            const corSelecionada = obterCorSelecionada();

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

            const personalizada = corSelecionada.value === "personalizada";

            let corFlor = "";
            let nomeProduto = "";
            let imagemFlor = "";

            if (personalizada) {
                const corInformada = nomeCorPersonalizada
                    ? nomeCorPersonalizada.value.trim()
                    : "";

                if (!corInformada) {
                    mostrarAviso(
                        "♡ Informe a cor que deseja para sua almofada."
                    );

                    if (nomeCorPersonalizada) {
                        nomeCorPersonalizada.focus();
                    }

                    return;
                }

                corFlor = "Personalizada: " + corInformada;

                nomeProduto =
                    "Almofada Amigurumi Flor - Cor Personalizada (" +
                    corInformada + ")";

                imagemFlor = "imagens/amigurumi-flor-azul.jpg";

            } else {
                const flor = coresFlor[corSelecionada.value];

                if (!flor) return;

                corFlor = flor.cor;
                nomeProduto = flor.nome;
                imagemFlor = flor.imagem;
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
            const precoFinal = 179.99 + adicionalPresente;

            const produtoFlor = {
                id: Date.now(),
                origem: "loja",

                produto: nomeProduto,
                imagem: imagemFlor,
                preco: precoFinal,

                fio: "100% Fio Amigurumi Chenille",
                corFlor: corFlor,
                tamanho: "Aproximadamente 25 cm de diâmetro",
                formato: "Flor",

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

            carrinho.push(produtoFlor);

            localStorage.setItem(
                "carrinhoDanygurumi",
                JSON.stringify(carrinho)
            );

            document.dispatchEvent(new Event("carrinhoAtualizado"));

            if (typeof window.atualizarCarrinhoFlutuante === "function") {
                window.atualizarCarrinhoFlutuante();
            }

            mostrarAviso("♡ Almofada de flor adicionada ao carrinho!");
        });
    }


    /* INICIALIZAÇÃO */

    atualizarPrecoFlor();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();
    atualizarFotoFlor();
    atualizarCorPersonalizada();

})();
