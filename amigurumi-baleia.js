
/* =========================================
   DANYGURUMI — AMIGURUMI BALEIA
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

    const opcoesModeloBaleia = document.querySelectorAll(
        'input[name="modeloBaleia"]'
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

    const modelosBaleia = {
        "azul-escuro": {
            nome: "Amigurumi Baleia Azul-Escuro",
            preco: 145,
            imagem: "imagens/amigurumi-baleia-azul-escuro.jpg",
            cor: "Azul-Escuro"
        },

        rosa: {
            nome: "Amigurumi Baleia Rosa",
            preco: 145,
            imagem: "imagens/amigurumi-baleia-rosa.jpg",
            cor: "Rosa"
        },

        verde: {
            nome: "Amigurumi Baleia Verde",
            preco: 145,
            imagem: "imagens/amigurumi-baleia-verde.jpg",
            cor: "Verde"
        },

        amarelo: {
            nome: "Amigurumi Baleia Amarela",
            preco: 145,
            imagem: "imagens/amigurumi-baleia-amarelo.jpg",
            cor: "Amarelo"
        }
    };


    /* AVISOS */

    function mostrarAviso(texto) {
        if (mensagemCarrinho) {
            mensagemCarrinho.textContent = texto;
        }
    }


    /* ATUALIZAR PREÇO */

    function atualizarPrecoBaleia() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloBaleia"]:checked'
        );

        const presenteSelecionado = document.querySelector(
            'input[name="presente"]:checked'
        );

        if (!modeloSelecionado || !precoProduto) return;

        const modelo = modelosBaleia[modeloSelecionado.value];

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

    function atualizarFotoBaleia() {
        const modeloSelecionado = document.querySelector(
            'input[name="modeloBaleia"]:checked'
        );

        if (!modeloSelecionado) return;

        const modelo = modelosBaleia[modeloSelecionado.value];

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

        atualizarPrecoBaleia();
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

    opcoesModeloBaleia.forEach(opcao => {
        opcao.addEventListener("change", () => {
            atualizarPrecoBaleia();
            atualizarFotoBaleia();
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
                'input[name="modeloBaleia"]:checked'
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

            const modelo = modelosBaleia[modeloSelecionado.value];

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

            const produtoBaleia = {
                id: Date.now(),
                origem: "loja",
                produto: modelo.nome,
                imagem: modelo.imagem,
                preco: precoFinal,

                fio: "Amigurumi Chenille (Tex 909)",
                corPetalas: modelo.cor,
                tamanho: "Aproximadamente 25 a 30 cm de comprimento, contando a cauda, e 18 a 22 cm de altura",

                modeloBaleia: modeloSelecionado.value,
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

            carrinho.push(produtoBaleia);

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

    atualizarPrecoBaleia();
    atualizarOpcoesPresente();
    atualizarCampoCartinha();

})();
