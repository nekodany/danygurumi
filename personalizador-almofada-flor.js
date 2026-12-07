
/* =========================================
   PERSONALIZADOR INTERATIVO - ALMOFADA FLOR
   DANYGURUMI
========================================= */

const painelAlmofadaFlor = document.querySelector(
    "#personalizador-almofada-flor"
);

if (painelAlmofadaFlor) {

    // CORES DISPONÍVEIS - FIO AMIGURUMI CHENILLE
    const coresChenille = [
        { nome: "Solar", cor: "#E8C94F" },
        { nome: "Flocos", cor: "#F4E9C9" },
        { nome: "Azul Candy", cor: "#83D4E8" },
        { nome: "Hortênsia", cor: "#83B9E8" },
        { nome: "Verde Candy", cor: "#A9D9B8" },
        { nome: "Acqua", cor: "#168ED8" },
        { nome: "Marinheiro", cor: "#174BA8" },
        { nome: "Quartzo", cor: "#E7A6CC" },
        { nome: "Penélope", cor: "#F1A28C" },
        { nome: "Chiclete", cor: "#E978AE" },
        { nome: "Macadâmia", cor: "#E8D9B8" },
        { nome: "Pitaya", cor: "#E64D91" },
        { nome: "Paixão", cor: "#E63848" },
        { nome: "Veludo", cor: "#922D43" },
        { nome: "Tijolo", cor: "#E87845" },
        { nome: "Eco", cor: "#A6D18B" },
        { nome: "Natureza", cor: "#658D60" },
        { nome: "Orquídea", cor: "#B99AD9" },
        { nome: "Mostarda", cor: "#D8A72E" },
        { nome: "Centeio", cor: "#E8D68C" },
        { nome: "Caramelito", cor: "#C99B68" },
        { nome: "Craft", cor: "#C99A5B" },
        { nome: "Terracota", cor: "#C95F42" },
        { nome: "Cerâmica", cor: "#A87964" },
        { nome: "Cacau", cor: "#765044" },
        { nome: "Brigadeiro", cor: "#59382F" },
        { nome: "Lenha", cor: "#68463A" },
        { nome: "Madeira", cor: "#B89A75" },
        { nome: "Branco", cor: "#F8F6F0" },
        { nome: "Matrix", cor: "#777777" },
        { nome: "Off White", cor: "#EDE9DD" },
        { nome: "Cromado", cor: "#A9A9AD" },
        { nome: "Preto", cor: "#242329" },
        { nome: "Mescla Pipoca Doce", cor: "#E8D9CE" },
        { nome: "Mescla Abraço", cor: "#E5C9C5" },
        { nome: "Mescla Safari", cor: "#C5B8A0" },
        { nome: "Mescla Pássaro", cor: "#A9C9D8" },
        { nome: "Mescla Gelato", cor: "#B8DDE4" },
        { nome: "Mescla Café", cor: "#B69B88" }
    ];

    // ELEMENTOS DA ILUSTRAÇÃO
    // IMPORTANTE: as pétalas são ellipse no HTML.
    const petalasAlmofada = painelAlmofadaFlor.querySelectorAll(
        "#petalas-almofada-flor ellipse"
    );

    const mioloAlmofada = painelAlmofadaFlor.querySelector(
        "#miolo-almofada-flor"
    );

    // CORES ESCOLHIDAS
    let corPetalasEscolhida = null;
    let corMioloEscolhida = null;

    // ELEMENTOS DO RESUMO
    const resumoPetalas = painelAlmofadaFlor.querySelector(
        "#resumo-cor-petalas"
    );

    const resumoMiolo = painelAlmofadaFlor.querySelector(
        "#resumo-cor-miolo"
    );

    const mensagemPersonalizacao = painelAlmofadaFlor.querySelector(
        "#mensagem-personalizacao-flor"
    );

    // ATUALIZAR RESUMO
    function atualizarResumoAlmofada() {

        if (resumoPetalas) {
            resumoPetalas.textContent = corPetalasEscolhida
                ? corPetalasEscolhida.nome
                : "Escolha uma cor";
        }

        if (resumoMiolo) {
            resumoMiolo.textContent = corMioloEscolhida
                ? corMioloEscolhida.nome
                : "Escolha uma cor";
        }
    }

    // CRIAR PALETAS
    function criarPaletaAlmofada(containerId, parte) {

        const container = painelAlmofadaFlor.querySelector(
            "#" + containerId
        );

        if (!container) return;

        container.innerHTML = "";

        coresChenille.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "amostra-cor-almofada";
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);
            botao.setAttribute("aria-pressed", "false");
            botao.dataset.cor = item.cor;
            botao.dataset.nome = item.nome;
            botao.style.backgroundColor = item.cor;

            botao.addEventListener("click", function() {

                // REMOVER SELEÇÃO ANTERIOR
                container.querySelectorAll("button").forEach(outro => {
                    outro.classList.remove("selecionado");
                    outro.setAttribute("aria-pressed", "false");
                });

                this.classList.add("selecionado");
                this.setAttribute("aria-pressed", "true");

                // ALTERAR PÉTALAS
                if (parte === "petalas") {

                    corPetalasEscolhida = item;

                    petalasAlmofada.forEach(petala => {
                        petala.setAttribute("fill", item.cor);
                        petala.setAttribute("fill-opacity", "1");
                    });

                }

                // ALTERAR MIOLO
                if (parte === "miolo") {

                    corMioloEscolhida = item;

                    if (mioloAlmofada) {
                        mioloAlmofada.setAttribute("fill", item.cor);
                        mioloAlmofada.setAttribute("fill-opacity", "1");
                    }
                }

                atualizarResumoAlmofada();

                if (mensagemPersonalizacao) {
                    mensagemPersonalizacao.textContent = "";
                }
            });

            container.appendChild(botao);
        });
    }

    // INICIAR PALETAS
    criarPaletaAlmofada("cores-petalas-flor", "petalas");
    criarPaletaAlmofada("cores-miolo-flor", "miolo");



// GERAR IMAGEM DA ALMOFADA PERSONALIZADA
function gerarImagemAlmofadaFlor() {

    const svgOriginal = painelAlmofadaFlor.querySelector(
        "#svg-almofada-flor"
    );

    if (!svgOriginal) {
        return "imagens/amigurumi-flor-chiclete.jpg";
    }

    // Criar uma cópia do SVG com as cores selecionadas
    const svgCopia = svgOriginal.cloneNode(true);

    // Garantir que o SVG tenha seu namespace
    svgCopia.setAttribute(
        "xmlns",
        "http://www.w3.org/2000/svg"
    );

    // Transformar o SVG em uma imagem que pode ser salva
    const svgTexto = new XMLSerializer().serializeToString(svgCopia);

    return "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(svgTexto);
}






    // BOTÃO ADICIONAR AO CARRINHO
    const botaoConfirmar = painelAlmofadaFlor.querySelector(
        "#confirmar-personalizacao-flor"
    );

    if (botaoConfirmar) {

        botaoConfirmar.addEventListener("click", function() {

            if (!corPetalasEscolhida || !corMioloEscolhida) {

                if (mensagemPersonalizacao) {
                    mensagemPersonalizacao.textContent =
                        "♡ Escolha a cor das pétalas e do miolo antes de continuar!";
                }

                return;
            }

            // RECUPERAR CARRINHO EXISTENTE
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

            // MONTAR PRODUTO PERSONALIZADO
            const produtoPersonalizado = {
    id: Date.now(),

    produto: "Almofada Amigurumi Flor",

    imagem: gerarImagemAlmofadaFlor(),

    fio: "100% Amigurumi Chenille",

    corPetalas: corPetalasEscolhida.nome,
    codigoPetalas: corPetalasEscolhida.cor,

    corMiolo: corMioloEscolhida.nome,
    codigoMiolo: corMioloEscolhida.cor,

    tamanho: "Aproximadamente 25 cm de diâmetro",

    preco: 179.99,

    quantidade: 1
};
            // ADICIONAR AO CARRINHO
            carrinho.push(produtoPersonalizado);
localStorage.setItem(
    "carrinhoDanygurumi",
    JSON.stringify(carrinho)
);

if (typeof window.atualizarCarrinhoFlutuante === "function") {
    window.atualizarCarrinhoFlutuante();
}

document.dispatchEvent(new Event("carrinhoAtualizado"));

            // ATUALIZAR CARRINHO FLUTUANTE, SE DISPONÍVEL
            if (typeof window.atualizarCarrinhoFlutuante === "function") {
                window.atualizarCarrinhoFlutuante();
            }

            // CONFIRMAÇÃO
            if (mensagemPersonalizacao) {
                mensagemPersonalizacao.textContent =
                    "♡ Sua almofada personalizada foi adicionada ao carrinho!";
            }

            botaoConfirmar.textContent = "♡ ADICIONADA AO CARRINHO!";
            

            // IR PARA O CARRINHO APÓS UM PEQUENO INTERVALO
            setTimeout(() => {
                window.location.href = "carrinho.html";
            }, 1200);
        });
    }

    // RESUMO INICIAL
    atualizarResumoAlmofada();
}
