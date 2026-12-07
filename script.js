console.log("Bem-vinda ao ateliê virtual da Danygurumi! ♡");


/* =========================================
    FILTRO DAS CATEGORIAS DA LOJA
========================================= */

const categoriasLoja = document.querySelectorAll(".categoria-redonda");
const produtosLoja = document.querySelectorAll(".produto");
const mensagemSemProdutos = document.querySelector(".mensagem-sem-produtos");

categoriasLoja.forEach(categoria => {
    categoria.addEventListener("click", function(event) {
        event.preventDefault();

        const filtro = this.dataset.filtro;
        let produtosVisiveis = 0;

        produtosLoja.forEach(produto => {
            const pertenceCategoria = produto.dataset.categoria === filtro;

            produto.hidden = !pertenceCategoria;

            if (pertenceCategoria) {
                produtosVisiveis++;
            }
        });

        if (mensagemSemProdutos) {
            mensagemSemProdutos.hidden = produtosVisiveis > 0;
        }

        document.querySelector("#produtos").scrollIntoView({
            behavior: "smooth"
        });
    });
});



/* =========================================
    MONTE SUA PEÇA - NAVEGAÇÃO
========================================= */

const botoesCriacao = document.querySelectorAll(".opcao-criacao");

const painelChaveiro = document.querySelector("#painel-chaveiro");
const painelgatinho = document.querySelector("#painel-gatinho");
const painelTapete = document.querySelector("#painel-tapete");

const escolhaTipo = document.querySelector(".escolha-tipo");
const selecaoModelos = document.querySelector("#selecao-modelos-chaveiro");

function voltarAoTopo(elemento) {
    elemento.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ESCOLHA DA CATEGORIA
botoesCriacao.forEach(botao => {
    botao.addEventListener("click", function() {

        const tipo = this.dataset.tipo;

        escolhaTipo.hidden = true;

        painelChaveiro.hidden = true;
        painelGatinho.hidden = true;
        painelTapete.hidden = true;
        selecaoModelos.hidden = true;

        if (tipo === "chaveiro") {
            selecaoModelos.hidden = false;
            voltarAoTopo(selecaoModelos);
        }

        if (tipo === "tapete") {
            painelTapete.hidden = false;
            voltarAoTopo(painelTapete);
        }

    });
});

// ESCOLHA DO MODELO DE CHAVEIRO
const botoesModelosNovos = document.querySelectorAll(
    ".card-modelo-chaveiro"
);

botoesModelosNovos.forEach(botao => {

    botao.addEventListener("click", function() {

        const modelo = this.dataset.modeloChaveiro;

        selecaoModelos.hidden = true;

        painelChaveiro.hidden = modelo !== "flor";
        painelGatinho.hidden = modelo !== "gatinho";

        if (modelo === "flor") {
            voltarAoTopo(painelChaveiro);
        }

        if (modelo === "gatinho") {
            voltarAoTopo(painelGatinho);
        }

    });

});

// VOLTAR DOS PERSONALIZADORES
document.querySelectorAll(".voltar-categorias").forEach(botao => {
    botao.addEventListener("click", function() {

        const painel = this.closest(".painel-personalizador");

        if (painel === painelChaveiro || painel === painelGatinho) {
            painelChaveiro.hidden = true;
            painelGatinho.hidden = true;

            selecaoModelos.hidden = false;
            voltarAoTopo(selecaoModelos);

        } else {
            painelTapete.hidden = true;
            escolhaTipo.hidden = false;

            voltarAoTopo(escolhaTipo);
        }
    });
});

// VOLTAR DA ESCOLHA DOS MODELOS
const voltarModelos = document.querySelector(".voltar-modelos-categorias");

if (voltarModelos) {
    voltarModelos.addEventListener("click", function() {
        selecaoModelos.hidden = true;
        escolhaTipo.hidden = false;

        voltarAoTopo(escolhaTipo);
    });
}



/* =========================================
    PERSONALIZADOR INTERATIVO - FLOR PUFF
========================================= */

const painelFlorPuff = document.querySelector("#painel-chaveiro");

if (painelFlorPuff) {

    // CORES DISPONÍVEIS
    const coresFlor = [
        { nome: "Rosa", cor: "#F2A6C7" },
        { nome: "Rosa claro", cor: "#F8D5E5" },
        { nome: "Lilás", cor: "#B99AE8" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#78A9E8" },
        { nome: "Azul claro", cor: "#A9DDF0" },
        { nome: "Amarelo", cor: "#F5D66E" },
        { nome: "Laranja", cor: "#F3A36B" },
        { nome: "Vermelho", cor: "#D96B83" },
        { nome: "Branco", cor: "#F5F1FF" },
        { nome: "Verde", cor: "#91C69B" },
        { nome: "Marrom", cor: "#A8795B" }
    ];


    // CRIAR AS PALETAS DE CORES
    function criarPaletaFlor(containerId, destino) {

        const container = document.getElementById(containerId);

        if (!container) return;

        container.innerHTML = "";

        coresFlor.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);

            botao.style.width = "30px";
            botao.style.height = "30px";
            botao.style.minWidth = "30px";
            botao.style.padding = "0";
            botao.style.margin = "5px";
            botao.style.borderRadius = "50%";
            botao.style.backgroundColor = item.cor;
            botao.style.border = "2px solid rgba(255,255,255,0.7)";
            botao.style.boxShadow = "0 0 8px rgba(0,0,0,0.2)";

            botao.addEventListener("click", function () {

                container.querySelectorAll("button").forEach(outro => {
                    outro.style.outline = "none";
                });

                botao.style.outline = "3px solid #F2B6DE";
                botao.style.outlineOffset = "3px";

                destino.forEach(elemento => {
                    elemento.setAttribute("fill", item.cor);
                    elemento.setAttribute("fill-opacity", "0.9");
                    elemento.setAttribute("stroke", "#F5F1FF");
                });

            });

            container.appendChild(botao);

        });

    }


    // SELEÇÃO DO TIPO DE FIO
    const botoesFioFlor = painelFlorPuff.querySelectorAll("[data-fio]");

    botoesFioFlor.forEach(botao => {

        botao.addEventListener("click", function () {

            botoesFioFlor.forEach(outro => {
                outro.classList.remove("selecionado");
            });

            this.classList.add("selecionado");

            criarPaletaFlor(
                "cores-petalas-flor",
                painelFlorPuff.querySelectorAll("#petalas-flor circle")
            );

            criarPaletaFlor(
                "cores-miolo-flor",
                [painelFlorPuff.querySelector("#miolo-flor")]
            );

        });

    });


    // COR DAS PÉTALAS E DO MIOLO
    // As paletas são liberadas ao escolher o tipo de fio.


    // COR DA ARGOLA
    const botoesArgolaFlor = painelFlorPuff.querySelectorAll("[data-argola]");
    const argolaFlor = painelFlorPuff.querySelector("#cor-argola");

    botoesArgolaFlor.forEach(botao => {

        botao.addEventListener("click", function () {

            botoesArgolaFlor.forEach(outro => {
                outro.classList.remove("selecionado");
            });

            this.classList.add("selecionado");

            if (this.dataset.argola === "dourada") {
                argolaFlor.setAttribute("stroke", "#E7B94F");
            } else {
                argolaFlor.setAttribute("stroke", "#C8D0DC");
            }

        });

    });


    // ADICIONAIS DA FLOR
    const botoesAdicionaisFlor =
        painelFlorPuff.querySelectorAll("[data-adicional]");

    botoesAdicionaisFlor.forEach(botao => {

        botao.addEventListener("click", function () {

            const nomeAdicional = this.dataset.adicional;
            const elemento = document.getElementById(
                "adicional-" + nomeAdicional
            );

            if (!elemento) return;

            const vaiMostrar = elemento.hidden;

            elemento.hidden = !vaiMostrar;

            this.classList.toggle("selecionado", vaiMostrar);

        });

    });

}


/* =========================================
    FLOR PUFF - PREÇO E CARRINHO
========================================= */

const painelCompraFlor = document.querySelector("#painel-chaveiro");

if (painelCompraFlor) {

    const precoFlor = document.querySelector("#preco-flor");
    const botaoCarrinhoFlor = document.querySelector("#adicionar-carrinho-flor");
    const mensagemCarrinhoFlor = document.querySelector("#mensagem-carrinho-flor");

    const precoBaseFlor = 25;

    const valoresAdicionaisFlor = {
        coracao: 3,
        flor: 4,
        folha: 2,
        estrela: 3
    };

    const nomesAdicionaisFlor = {
        coracao: "Mini coração",
        flor: "Mini flor",
        folha: "Mini folha",
        estrela: "Mini estrela"
    };

    // CALCULAR O PREÇO
    function calcularPrecoFlor() {

        let total = precoBaseFlor;

        painelCompraFlor
            .querySelectorAll("[data-adicional].selecionado")
            .forEach(botao => {

                const adicional = botao.dataset.adicional;
                total += valoresAdicionaisFlor[adicional] || 0;

            });

        return total;
    }

    // ATUALIZAR O PREÇO NA TELA
    function atualizarPrecoFlor() {

        const total = calcularPrecoFlor();

        precoFlor.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    }

    // GUARDAR AS CORES ESCOLHIDAS
    const paletaPetalas = document.querySelector("#cores-petalas-flor");
    const paletaMiolo = document.querySelector("#cores-miolo-flor");

    [paletaPetalas, paletaMiolo].forEach(paleta => {

        if (!paleta) return;

        paleta.addEventListener("click", function(event) {

            const botao = event.target.closest("button");

            if (!botao) return;

            paleta.dataset.corSelecionada = botao.title;

        });

    });

    // ATUALIZAR PREÇO QUANDO ESCOLHER ADICIONAIS
    painelCompraFlor
        .querySelectorAll("[data-adicional]")
        .forEach(botao => {

            botao.addEventListener("click", function() {

                // Aguarda a seleção do adicional ser atualizada
                setTimeout(atualizarPrecoFlor, 0);

            });

        });

    // ADICIONAR AO CARRINHO
    botaoCarrinhoFlor.addEventListener("click", function() {

        const fioSelecionado = painelCompraFlor.querySelector(
            "[data-fio].selecionado"
        );

        const argolaSelecionada = painelCompraFlor.querySelector(
            "[data-argola].selecionado"
        );

        const adicionaisEscolhidos = [];

        painelCompraFlor
            .querySelectorAll("[data-adicional].selecionado")
            .forEach(botao => {

                adicionaisEscolhidos.push({
                    nome: nomesAdicionaisFlor[botao.dataset.adicional],
                    valor: valoresAdicionaisFlor[botao.dataset.adicional]
                });

            });

        const svgFlor = document.querySelector(
    "#painel-chaveiro .palco-flor-puff svg"
);

    const produtoFlor = {
    id: Date.now(),
    produto: "Chaveiro Flor Puff",

    // Guarda a ilustração personalizada da flor
    previewSVG: svgFlor ? svgFlor.outerHTML : "",

    fio: fioSelecionado
        ? fioSelecionado.textContent.trim()
        : "Não selecionado",

    corPetalas: paletaPetalas.dataset.corSelecionada || "Não selecionada",

    corMiolo: paletaMiolo.dataset.corSelecionada || "Não selecionada",

    argola: argolaSelecionada
        ? argolaSelecionada.textContent.trim()
        : "Não selecionada",

    adicionais: adicionaisEscolhidos,

    tamanho: "Aproximadamente 3 cm",

    preco: calcularPrecoFlor()
};

        // RECUPERAR O CARRINHO EXISTENTE
        let carrinho = [];

        try {
            carrinho = JSON.parse(
                localStorage.getItem("carrinhoDanygurumi")
            ) || [];
        } catch (erro) {
            carrinho = [];
        }

        // ADICIONAR A NOVA FLOR
        carrinho.push(produtoFlor);

        localStorage.setItem(
            "carrinhoDanygurumi",
            JSON.stringify(carrinho)
        );

        atualizarCarrinhoFlutuante();

        mensagemCarrinhoFlor.textContent =
            "♡ Flor Puff adicionada ao carrinho!";

    });

    // PREÇO INICIAL
    atualizarPrecoFlor();

}


/* =========================================
    CARRINHO DANYGURUMI - EXIBIR PRODUTOS
========================================= */

const listaCarrinho = document.querySelector("#lista-carrinho");

if (listaCarrinho) {

    const carrinhoVazio = document.querySelector("#carrinho-vazio");
    const resumoCarrinho = document.querySelector("#resumo-carrinho");
    const totalCarrinho = document.querySelector("#total-carrinho");

    // BUSCAR PRODUTOS SALVOS
    function obterCarrinho() {
        try {
            return JSON.parse(
                localStorage.getItem("carrinhoDanygurumi")
            ) || [];
        } catch (erro) {
            return [];
        }
    }

    // FORMATAR PREÇOS
    function formatarValor(valor) {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // CARREGAR PRODUTOS
    function carregarCarrinho() {

        const produtos = obterCarrinho();

        listaCarrinho.innerHTML = "";

        let total = 0;

        // VERIFICAR SE ESTÁ VAZIO
        if (produtos.length === 0) {
            carrinhoVazio.hidden = false;
            resumoCarrinho.hidden = true;
            return;
        }

        carrinhoVazio.hidden = true;
        resumoCarrinho.hidden = false;

        // CRIAR CARTÃO DE CADA PRODUTO
        produtos.forEach(produto => {

            const quantidade = Number(produto.quantidade) || 1;

total += (Number(produto.preco) || 0) * quantidade;

            const card = document.createElement("article");
            card.className = "item-carrinho";

                       // ÁREA DA FOTO
            const areaFoto = document.createElement("div");
            areaFoto.className = "foto-item-carrinho";

            if (produto.previewSVG) {

                areaFoto.innerHTML = produto.previewSVG;

            } else if (produto.imagem) {

                const imagem = document.createElement("img");

                imagem.src = produto.imagem;
                imagem.alt = produto.produto || "Produto Danygurumi";

                imagem.onerror = function () {
                    areaFoto.innerHTML = "<span>✧ FOTO EM BREVE ✧</span>";
                };

                areaFoto.appendChild(imagem);

            } else {

                areaFoto.innerHTML = "<span>✧ FOTO EM BREVE ✧</span>";

            }

              // ÁREA DAS INFORMAÇÕES

                
    const informacoesProduto = document.createElement("div");
            informacoesProduto.className = "informacoes-item-carrinho";

            
const identificacao = document.createElement("span");
identificacao.className = "identificacao-item";
identificacao.textContent =
    produto.produto === "Chaveiro Baleia" ||
    produto.produto?.includes("Almofada Amigurumi Buquê") ||
    produto.produto?.includes("Almofada Amigurumi Flor") ||
    produto.produto?.includes("Amigurumi Abelha") ||
    produto.produto?.includes("Amigurumi Baleia") ||
    produto.produto?.includes("Tapete Folha Natalino")
    || produto.produto?.includes("Cardigan de Crochê 2 Cores")
    || produto.produto?.includes("Manta de Bebê Estrela")
        ? "✧ PRODUTO DA LOJINHA ✧"
        : "✧ SUA CRIAÇÃO ✧";


            // NOME DO PRODUTO
            const titulo = document.createElement("h2");
            titulo.textContent =
                produto.produto || "Peça personalizada";

            // DETALHES
            const detalhes = document.createElement("div");
            detalhes.className = "detalhes-item-carrinho";





const informacoes = produto.produto === "Chaveiro Gatinho Puff"
    ? [
        "Tipo de fio: " + (produto.fio || "Amigurumi Soft"),
        "Cor do corpo: " + (produto.corCorpo || "Não selecionada"),
        "Cor da barriguinha: " + (produto.corBarriga || "Não selecionada"),
        "Argola: " + (produto.argola || "Não selecionada"),
        "Bigodes: " + (produto.bigodes ? "Sim" : "Não"),
        "Lacinho: " + (produto.lacinho ? "Sim" : "Não")
    ]

    : produto.produto === "Chaveiro Baleia"
    ? [
        "Tipo de fio: " + (produto.fio || "Não informado"),
        "Argola: " + (produto.argola || "Não informada"),
        "Tamanho: " + (produto.tamanho || "Não informado")
    ]

    : produto.produto?.includes("Almofada Amigurumi Buquê")
        ? [
            "Modelo: " + (produto.modeloBuque === "rosas"
                ? "Buquê de Rosas"
                : "Buquê de Girassóis"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Tamanho: " + (produto.tamanho || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto?.includes("Amigurumi Abelha")
        ? [
            "Cor da abelha: " + (produto.corPetalas || "Não informada"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Tamanho: " + (produto.tamanho || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto?.includes("Amigurumi Baleia")
        ? [
            "Cor da baleia: " + (produto.corPetalas || "Não informada"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Tamanho: " + (produto.tamanho || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto === "Tapete Flor de Coqueiro"
        ? [
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Modo de cores: " + (produto.modoCores || "Não informado"),
            "Cor do miolo: " + (produto.corMiolo || "Não selecionada"),
            "Cor da lateral: " + (produto.corLateral || "Não selecionada"),
            "Cor das pétalas: " + (produto.corPetalas || "Não selecionada"),
            "Tamanho: " + (produto.tamanho || "Não informado")
        ]

    : produto.produto === "Tapete Oval Bico de Corações"
        ? [
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Modo de cores: " + (produto.modoCores || "Não informado"),
            "Cor da base: " + (produto.corBase || "Não selecionada"),
            "Cor dos 18 corações: " + (produto.corCoracoes || "Não selecionada"),
            "Tamanho: " + (produto.tamanho || "Não informado")
        ]

    : produto.produto?.includes("Kit Tapete Folha Natalino")
        ? [
            "Combinação de cores: " + (produto.corTapete || "Não informada"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Quantidade de peças: " + (produto.quantidadePecas || "Não informada"),
            "Tapetes: " + (produto.tamanhoTapetes || "Não informado"),
            "Passadeira: " + (produto.tamanhoPassadeira || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto?.includes("Tapete Folha Natalino")
        ? [
            "Combinação de cores: " + (produto.corTapete || "Não informada"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Diâmetro: " + (produto.tamanho || "Não informado"),
            "Formato: " + (produto.formato || "Não informado"),
            "Uso: " + (produto.uso || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto?.includes("Cardigan de Crochê 2 Cores")
        ? [
            "Modelo: " + (produto.corCardigan || "Não informado"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Quantidade de cores: " + (produto.quantidadeCores || "Não informada"),
            "Tamanho: " + (produto.tamanho || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto?.includes("Manta de Bebê Estrela")
        ? [
            "Cor da manta: " + (produto.corManta || "Não informada"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Formato: " + (produto.formato || "Não informado"),
            "Tamanho: " + (produto.tamanho || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto?.includes("Bolsa Tote Artesanal")
        ? [
            "Cor da bolsa: " + (produto.corBolsa || "Não informada"),
            "Material: " + (produto.material || "Não informado"),
            "Tamanho: " + (produto.tamanho || "Não informado"),
            "Comprimento da alça: " + (produto.comprimentoAlca || "Não informado"),
            "Brinde de lançamento: " + (produto.brinde || "Não informado"),
            "É para presente: " + (produto.presente || "Não informado"),
            ...(produto.presente === "Sim"
                ? [
                    "Embalagem: " + (produto.destinatario || "Não informada"),
                    "Cartinha personalizada: " + (produto.cartinha || "Não informada"),
                    ...(produto.cartinha === "Sim" && produto.mensagemCartinha
                        ? ["Mensagem: " + produto.mensagemCartinha]
                        : [])
                ]
                : [])
        ]

    : produto.produto === "Kit Tapetes Retangulares"
        ? [
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Modo de cores: " + (produto.modoCores || "Não informado"),
            ...(produto.fio === "Barroco Natural"
                ? ["Cor: Natural do fio (Cru)"]
                : produto.modoCores === "Kit inteiro de uma cor"
                    ? ["Cor de todas as carreiras: " + (produto.corCentro || "Não informada")]
                    : [
                        "Cor 1 — Carreiras 1, 4 e 6: " + (produto.corCentro || "Não informada"),
                        "Cor 2 — Carreiras 2 e 5: " + (produto.corFaixas || "Não informada"),
                        "Cor 3 — Carreiras 3 e 7 (bico): " + (produto.corCorpo || "Não informada")
                    ]),
            "Composição: " + (produto.quantidadePecas || 3) + " peças",
            ...(produto.pecas || []),
            "Peso: " + (produto.peso || "Não informado")
        ]

    : produto.produto?.includes("Almofada Amigurumi Flor")
        ? [
            "Cor das pétalas: " + (produto.corPetalas || "Não informada"),
            "Cor do miolo: " + (produto.corMiolo || "Não informada"),
            "Tipo de fio: " + (produto.fio || "Não informado"),
            "Tamanho: " + (produto.tamanho || "Não informado")
        ]

    : [
        "Tipo de fio: " + (produto.fio || "Não informado"),
        "Cor das pétalas: " + (produto.corPetalas || "Não selecionada"),
        "Cor do miolo: " + (produto.corMiolo || "Não selecionada"),
        "Argola: " + (produto.argola || "Não selecionada"),
        "Tamanho: " + (produto.tamanho || "Não informado")
    ];








// EXIBIR INFORMAÇÕES DO PRODUTO
informacoes.forEach(info => {
    const linha = document.createElement("p");
    linha.textContent = info;
    detalhes.appendChild(linha);
});




            
// ADICIONAIS
if (produto.produto !== "Chaveiro Gatinho Puff") {

    const adicionais = document.createElement("p");

    if (produto.adicionais && produto.adicionais.length > 0) {
        adicionais.textContent =
            "Adicionais: " +
            produto.adicionais.map(item =>
                item.nome + " (" + formatarValor(item.valor) + ")"
            ).join(", ");
    } else {
        adicionais.textContent = "Adicionais: Nenhum";
    }

    detalhes.appendChild(adicionais);
}


           
            // PREÇO UNITÁRIO
            const preco = document.createElement("strong");
            preco.className = "preco-item-carrinho";
            preco.textContent = formatarValor(produto.preco) + " cada";

            // CONTROLE DE QUANTIDADE
            const controleQuantidade = document.createElement("div");
            controleQuantidade.className = "controle-quantidade-carrinho";

            const botaoDiminuir = document.createElement("button");
            botaoDiminuir.type = "button";
            botaoDiminuir.className = "diminuir-quantidade-carrinho";
            botaoDiminuir.textContent = "−";
            botaoDiminuir.disabled = quantidade <= 1;
            botaoDiminuir.setAttribute("aria-label", "Diminuir quantidade");

            const numeroQuantidade = document.createElement("span");
            numeroQuantidade.className = "quantidade-item-carrinho";
            numeroQuantidade.textContent = quantidade;

            const botaoAumentar = document.createElement("button");
            botaoAumentar.type = "button";
            botaoAumentar.className = "aumentar-quantidade-carrinho";
            botaoAumentar.textContent = "+";
            botaoAumentar.setAttribute("aria-label", "Aumentar quantidade");

            // DIMINUIR QUANTIDADE
            botaoDiminuir.addEventListener("click", function () {

                if (quantidade <= 1) return;

                const carrinhoAtual = obterCarrinho();

                const itemAtual = carrinhoAtual.find(item =>
                    item.id === produto.id
                );

                if (!itemAtual) return;

                itemAtual.quantidade = Math.max(
                    1,
                    (Number(itemAtual.quantidade) || 1) - 1
                );

                localStorage.setItem(
                    "carrinhoDanygurumi",
                    JSON.stringify(carrinhoAtual)
                );

                carregarCarrinho();

                if (typeof atualizarCarrinhoFlutuante === "function") {
                    atualizarCarrinhoFlutuante();
                }
            });

            // AUMENTAR QUANTIDADE
            botaoAumentar.addEventListener("click", function () {

                const carrinhoAtual = obterCarrinho();

                const itemAtual = carrinhoAtual.find(item =>
                    item.id === produto.id
                );

                if (!itemAtual) return;

                itemAtual.quantidade =
                    (Number(itemAtual.quantidade) || 1) + 1;

                localStorage.setItem(
                    "carrinhoDanygurumi",
                    JSON.stringify(carrinhoAtual)
                );

                carregarCarrinho();

                if (typeof atualizarCarrinhoFlutuante === "function") {
                    atualizarCarrinhoFlutuante();
                }
            });

            controleQuantidade.appendChild(botaoDiminuir);
            controleQuantidade.appendChild(numeroQuantidade);
            controleQuantidade.appendChild(botaoAumentar);

            // SUBTOTAL DO PRODUTO
            const subtotalProduto = document.createElement("p");
            subtotalProduto.className = "subtotal-item-carrinho";
            subtotalProduto.textContent =
                "Subtotal: " +
                formatarValor((Number(produto.preco) || 0) * quantidade);

            // BOTÃO REMOVER
            const remover = document.createElement("button");

            remover.type = "button";
            remover.className = "remover-item-carrinho";
            remover.textContent = "× REMOVER";

            remover.addEventListener("click", function () {

                const carrinhoAtual = obterCarrinho();

                const atualizado = carrinhoAtual.filter(item =>
                    item.id !== produto.id
                );

                localStorage.setItem(
                    "carrinhoDanygurumi",
                    JSON.stringify(atualizado)
                );

                carregarCarrinho();

                if (typeof atualizarCarrinhoFlutuante === "function") {
                    atualizarCarrinhoFlutuante();
                }
            });

            // MONTAR INFORMAÇÕES
            informacoesProduto.appendChild(identificacao);
            informacoesProduto.appendChild(titulo);
            informacoesProduto.appendChild(detalhes);
            informacoesProduto.appendChild(preco);
            informacoesProduto.appendChild(controleQuantidade);
            informacoesProduto.appendChild(subtotalProduto);
            informacoesProduto.appendChild(remover);


            // MONTAR INFORMAÇÕES
            informacoesProduto.appendChild(identificacao);
            informacoesProduto.appendChild(titulo);
            informacoesProduto.appendChild(detalhes);
            informacoesProduto.appendChild(preco);
            informacoesProduto.appendChild(remover);

            // MONTAR CARTÃO
            card.appendChild(areaFoto);
            card.appendChild(informacoesProduto);

            listaCarrinho.appendChild(card);

        });

        // ATUALIZAR TOTAL
        totalCarrinho.textContent = formatarValor(total);

    }


    // INICIAR CARRINHO
    carregarCarrinho();


    
    // =========================================
    // ENVIAR PEDIDO PARA O INSTAGRAM
    // DIVIDIDO EM VÁRIAS MENSAGENS
    // =========================================

    const botaoFinalizar = document.querySelector("#finalizar-pedido");

    if (botaoFinalizar) {

        botaoFinalizar.addEventListener("click", async function () {

            const produtos = obterCarrinho();

            if (!produtos.length) {
                mensagemCarrinho("♡ Seu carrinho está vazio!");
                return;
            }

            const chavePartes = "pedidoDanygurumiPartes";
            const chaveIndice = "pedidoDanygurumiIndice";

            let partes = [];
            let indiceAtual = 0;

            // VERIFICAR SE JÁ EXISTE UM PEDIDO SENDO ENVIADO
            const partesSalvas = sessionStorage.getItem(chavePartes);

            if (partesSalvas) {

                partes = JSON.parse(partesSalvas);
                indiceAtual = Number(sessionStorage.getItem(chaveIndice)) || 0;

            } else {

                let total = 0;
                const blocos = [];

                // MONTAR OS PRODUTOS
                produtos.forEach((produto, indice) => {

                    const quantidade = Number(produto.quantidade) || 1;
                    const preco = Number(produto.preco) || 0;
                    const subtotal = preco * quantidade;

                    total += subtotal;

                    const card = listaCarrinho.querySelectorAll(
                        ".item-carrinho"
                    )[indice];

                    const identificacao = card?.querySelector(
                        ".identificacao-item"
                    )?.textContent || "";

                    const titulo = card?.querySelector("h2")?.textContent
                        || produto.produto
                        || "Peça personalizada";

                    const detalhes = card?.querySelector(
                        ".detalhes-item-carrinho"
                    )?.innerText || "";

                    const adicionais = produto.adicionais?.length
                        ? produto.adicionais.map(item =>
                            `${item.nome} (${formatarValor(item.valor)})`
                        ).join(", ")
                        : "Nenhum";

                    blocos.push(
`━━━━━━━━━━━━━━━━━━

${identificacao}
${titulo}

${detalhes}

Quantidade: ${quantidade}
Adicionais: ${adicionais}
Valor unitário: ${formatarValor(preco)}
Subtotal: ${formatarValor(subtotal)}`
                    );

                });

                // DIVIDIR O TEXTO EM MENSAGENS MENORES
                const limite = 900;
                const textos = [];

                blocos.forEach(bloco => {

                    const linhas = bloco.split("\n");

                    linhas.forEach(linha => {

                        if (linha.length <= limite) {
                            textos.push(linha);
                            return;
                        }

                        const palavras = linha.split(" ");
                        let linhaAtual = "";

                        palavras.forEach(palavra => {

                            if ((linhaAtual + " " + palavra).trim().length > limite) {
                                textos.push(linhaAtual);
                                linhaAtual = palavra;
                            } else {
                                linhaAtual = (linhaAtual + " " + palavra).trim();
                            }

                        });

                        if (linhaAtual) {
                            textos.push(linhaAtual);
                        }

                    });

                    textos.push("");

                });

                // AGRUPAR EM PARTES
                let mensagemAtual = "";

                textos.forEach(texto => {

                    const teste = mensagemAtual
                        ? mensagemAtual + "\n" + texto
                        : texto;

                    if (teste.length > limite && mensagemAtual) {
                        partes.push(mensagemAtual.trim());
                        mensagemAtual = texto;
                    } else {
                        mensagemAtual = teste;
                    }

                });

                if (mensagemAtual.trim()) {
                    partes.push(mensagemAtual.trim());
                }

                // ADICIONAR CABEÇALHO E TOTAL EM CADA PARTE
                const totalPartes = partes.length;

                partes = partes.map((parte, indice) =>
`♡ OLÁ, DANYGURUMI! GOSTARIA DE FINALIZAR MEU PEDIDO ♡

✧ PEDIDO — PARTE ${indice + 1}/${totalPartes} ✧

${parte}

✧ TOTAL DO PEDIDO: ${formatarValor(total)} ✧`
                );

                sessionStorage.setItem(chavePartes, JSON.stringify(partes));
                sessionStorage.setItem(chaveIndice, "0");

            }

            // VERIFICAR SE TODAS AS PARTES JÁ FORAM COPIADAS
            if (indiceAtual >= partes.length) {

                sessionStorage.removeItem(chavePartes);
                sessionStorage.removeItem(chaveIndice);

                mensagemCarrinho(
                    "♡ Todas as partes do pedido foram copiadas! Obrigada. ✨"
                );

                return;
            }

            const mensagem = partes[indiceAtual];

            let mensagemCopiada = false;

            // COPIAR A PARTE ATUAL
            try {

                if (navigator.clipboard && window.isSecureContext) {

                    await navigator.clipboard.writeText(mensagem);
                    mensagemCopiada = true;

                } else {

                    throw new Error("Área de transferência indisponível");

                }

            } catch (erro) {

                // MÉTODO ALTERNATIVO DE CÓPIA
                const campo = document.createElement("textarea");

                campo.value = mensagem;
                campo.style.position = "fixed";
                campo.style.left = "-9999px";

                document.body.appendChild(campo);

                campo.focus();
                campo.select();

                try {
                    mensagemCopiada = document.execCommand("copy");
                } catch (erroCopia) {
                    mensagemCopiada = false;
                }

                campo.remove();

            }

            if (!mensagemCopiada) {

                mensagemCarrinho(
                    "♡ Não conseguimos copiar esta parte. Tente novamente."
                );

                return;
            }

            // AVANÇAR PARA A PRÓXIMA PARTE
            sessionStorage.setItem(
                chaveIndice,
                String(indiceAtual + 1)
            );

            // ABRIR DIRECT DO INSTAGRAM
            window.open(
                "https://ig.me/m/danygurumi.atelie",
                "_blank"
            );

            mensagemCarrinho(
                `♡ Parte ${indiceAtual + 1} de ${partes.length} copiada! Cole e envie no Direct. Depois volte ao carrinho e clique novamente para copiar a próxima parte. ✨`
            );

        });

    }


    // =========================================
    // MENSAGEM DE AVISO DO CARRINHO
    // =========================================

    function mensagemCarrinho(texto) {

        let aviso = document.querySelector("#aviso-envio-carrinho");

        if (!aviso) {

            aviso = document.createElement("p");
            aviso.id = "aviso-envio-carrinho";
            aviso.setAttribute("role", "status");

            document.querySelector("#resumo-carrinho")
                .appendChild(aviso);
        }

        aviso.textContent = texto;
    }

}





/* =========================================
    ATUALIZAR CARRINHO FLUTUANTE
========================================= */

function atualizarCarrinhoFlutuante() {

    let produtos = [];

    try {
        produtos = JSON.parse(
            localStorage.getItem("carrinhoDanygurumi") || "[]"
        );

        if (!Array.isArray(produtos)) {
            produtos = [];
        }

    } catch (erro) {
        produtos = [];
    }

    // CALCULAR QUANTIDADE
    const quantidade = produtos.reduce((soma, produto) => {
        return soma + (Number(produto.quantidade) || 1);
    }, 0);

    // CALCULAR VALOR TOTAL
    const total = produtos.reduce((soma, produto) => {
        const preco = Number(produto.preco) || 0;
        const qtd = Number(produto.quantidade) || 1;

        return soma + (preco * qtd);
    }, 0);

    // ELEMENTOS DO CARRINHO
    const campoQuantidade = document.querySelectorAll(
        "#quantidade-carrinho"
    );

    const campoValor = document.querySelectorAll(
        "#valor-carrinho-flutuante"
    );

    // ATUALIZAR QUANTIDADE
    campoQuantidade.forEach(campo => {
        campo.textContent =
            quantidade + (quantidade === 1 ? " item" : " itens");
    });

    // ATUALIZAR VALOR
    campoValor.forEach(campo => {
        campo.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    });
}

// DISPONIBILIZAR A FUNÇÃO GLOBALMENTE
window.atualizarCarrinhoFlutuante = atualizarCarrinhoFlutuante;

// OUVIR ATUALIZAÇÕES DO CARRINHO
document.addEventListener(
    "carrinhoAtualizado",
    atualizarCarrinhoFlutuante
);

window.addEventListener(
    "storage",
    atualizarCarrinhoFlutuante
);

// ATUALIZAÇÃO INICIAL
atualizarCarrinhoFlutuante();



/* =========================================
    PERSONALIZADOR INTERATIVO - GATINHO PUFF
========================================= */

const painelGatinho = document.querySelector("#painel-gatinho");

if (painelGatinho) {

    // CORES DISPONÍVEIS
    const coresGatinho = [
        { nome: "Rosa", cor: "#F2A6C7" },
        { nome: "Rosa claro", cor: "#F8D5E5" },
        { nome: "Lilás", cor: "#B99AE8" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#78A9E8" },
        { nome: "Azul claro", cor: "#A9DDF0" },
        { nome: "Amarelo", cor: "#F5D66E" },
        { nome: "Laranja", cor: "#F3A36B" },
        { nome: "Vermelho", cor: "#D96B83" },
        { nome: "Branco", cor: "#F5F1FF" },
        { nome: "Verde", cor: "#91C69B" },
        { nome: "Marrom", cor: "#A8795B" },
        { nome: "Preto", cor: "#292638" }
    ];

    const corpoGato = painelGatinho.querySelector("#corpo-gato");
    const barrigaGato = painelGatinho.querySelector("#barriga-gato");
    const orelhasGato = painelGatinho.querySelector("#orelhas-gato");
    const interiorOrelhas = painelGatinho.querySelector("#interior-orelhas-gato");
    const argolaGato = painelGatinho.querySelector("#cor-argola-gato");
    const bigodesGato = painelGatinho.querySelector("#bigodes-gato");
    const lacinhoGato = painelGatinho.querySelector("#lacinho-gato");

    let corCorpoGato = null;
    let corBarrigaGato = null;

    // CRIAR PALETAS
    function criarPaletaGato(containerId, aoSelecionar) {

        const container = painelGatinho.querySelector("#" + containerId);

        if (!container) return;

        container.innerHTML = "";

        coresGatinho.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);

            botao.style.width = "30px";
            botao.style.height = "30px";
            botao.style.minWidth = "30px";
            botao.style.padding = "0";
            botao.style.margin = "5px";
            botao.style.borderRadius = "50%";
            botao.style.backgroundColor = item.cor;
            botao.style.border = "2px solid rgba(255,255,255,0.7)";
            botao.style.boxShadow = "0 0 8px rgba(0,0,0,0.2)";

            botao.addEventListener("click", function() {

                container.querySelectorAll("button").forEach(outro => {
                    outro.style.outline = "none";
                });

                botao.style.outline = "3px solid #F2B6DE";
                botao.style.outlineOffset = "3px";

                aoSelecionar(item);
            });

            container.appendChild(botao);
        });
    }

    // COR DO CORPO
    criarPaletaGato("cores-corpo-gato", function(item) {

        corCorpoGato = item;

        corpoGato.setAttribute("fill", item.cor);
        corpoGato.setAttribute("fill-opacity", "0.9");
        corpoGato.setAttribute("stroke", item.cor);

        orelhasGato.setAttribute("stroke", item.cor);

        // Atualiza a barriguinha se estiver usando a mesma cor
        if (!corBarrigaGato) {
            barrigaGato.setAttribute("fill", item.cor);
            barrigaGato.setAttribute("stroke", item.cor);
        }

        painelGatinho.querySelector("#cores-corpo-gato")
            .dataset.corSelecionada = item.nome;

        if (document.querySelector('[data-barriga-gato="igual"].selecionado')) {
            corBarrigaGato = item;
            atualizarBarriga(item);
        }
    });

    // ATUALIZAR BARRIGUINHA
    function atualizarBarriga(item) {

        barrigaGato.setAttribute("fill", item.cor);
        barrigaGato.setAttribute("fill-opacity", "0.9");
        barrigaGato.setAttribute("stroke", item.cor);

        painelGatinho.querySelector("#cores-barriga-gato")
            .dataset.corSelecionada = item.nome;
    }

    // ESCOLHA DA BARRIGUINHA
    const botoesBarriga = painelGatinho.querySelectorAll("[data-barriga-gato]");
    const paletaBarriga = painelGatinho.querySelector("#cores-barriga-gato");

    botoesBarriga.forEach(botao => {

        botao.addEventListener("click", function() {

            botoesBarriga.forEach(outro => outro.classList.remove("selecionado"));
            this.classList.add("selecionado");

            if (this.dataset.barrigaGato === "igual") {

                paletaBarriga.hidden = true;

                if (corCorpoGato) {
                    corBarrigaGato = corCorpoGato;
                    atualizarBarriga(corCorpoGato);
                }

            } else {

                paletaBarriga.hidden = false;

                if (!paletaBarriga.dataset.criada) {
                    criarPaletaGato("cores-barriga-gato", function(item) {
                        corBarrigaGato = item;
                        atualizarBarriga(item);
                    });

                    paletaBarriga.dataset.criada = "sim";
                }
            }
        });
    });

    // ARGOLA
    painelGatinho.querySelectorAll("[data-argola-gato]").forEach(botao => {

        botao.addEventListener("click", function() {

            painelGatinho.querySelectorAll("[data-argola-gato]")
                .forEach(outro => outro.classList.remove("selecionado"));

            this.classList.add("selecionado");

            argolaGato.setAttribute(
                "stroke",
                this.dataset.argolaGato === "dourada"
                    ? "#E7B94F"
                    : "#C8D0DC"
            );
        });
    });

    // DETALHES: BIGODES E LACINHO
    painelGatinho.querySelectorAll("[data-detalhe-gato]").forEach(botao => {

        botao.addEventListener("click", function() {

            const detalhe = this.dataset.detalheGato;

            if (detalhe === "bigodes" || detalhe === "sem-bigodes") {

                painelGatinho.querySelectorAll('[data-detalhe-gato="bigodes"], [data-detalhe-gato="sem-bigodes"]')
                    .forEach(outro => outro.classList.remove("selecionado"));

                this.classList.add("selecionado");

                bigodesGato.hidden = detalhe === "sem-bigodes";
            }

            if (detalhe === "lacinho") {

                this.classList.toggle("selecionado");
                lacinhoGato.hidden = !this.classList.contains("selecionado");
            }
        });
    });

}



/* =========================================
    GATINHO PUFF - PREÇO E CARRINHO
========================================= */

const painelCompraGatinho = document.querySelector("#painel-gatinho");

if (painelCompraGatinho) {

    const botaoCarrinhoGatinho = painelCompraGatinho.querySelector("#adicionar-carrinho-gatinho");
    const mensagemCarrinhoGatinho = painelCompraGatinho.querySelector("#mensagem-carrinho-gatinho");

    if (botaoCarrinhoGatinho) {

        botaoCarrinhoGatinho.addEventListener("click", function() {

            const paletaCorpo = painelCompraGatinho.querySelector("#cores-corpo-gato");
            const paletaBarriga = painelCompraGatinho.querySelector("#cores-barriga-gato");

            const corpoSelecionado = paletaCorpo?.dataset.corSelecionada;

            if (!corpoSelecionado) {
                mensagemCarrinhoGatinho.textContent = "♡ Escolha primeiro a cor do corpinho!";
                return;
            }

            const barrigaSelecionada = paletaBarriga?.dataset.corSelecionada || corpoSelecionado;

            const argolaSelecionada = painelCompraGatinho.querySelector("[data-argola-gato].selecionado");

            if (!argolaSelecionada) {
                mensagemCarrinhoGatinho.textContent = "♡ Escolha a cor da argola!";
                return;
            }

            const svgGatinho = painelCompraGatinho.querySelector("#ilustracao-gatinho");
            const bigodes = painelCompraGatinho.querySelector("#bigodes-gato");
            const lacinho = painelCompraGatinho.querySelector("#lacinho-gato");

            const produtoGatinho = {
                id: Date.now(),
                produto: "Chaveiro Gatinho Puff",
                previewSVG: svgGatinho ? svgGatinho.outerHTML : "",
                fio: "Amigurumi Soft",
                corCorpo: corpoSelecionado,
                corBarriga: barrigaSelecionada,
                argola: argolaSelecionada.textContent.trim(),
                bigodes: bigodes ? !bigodes.hidden : false,
                lacinho: lacinho ? !lacinho.hidden : false,
                tamanho: "A definir",
                preco: 25
            };

            let carrinho = [];

            try {
                carrinho = JSON.parse(localStorage.getItem("carrinhoDanygurumi")) || [];
            } catch (erro) {
                carrinho = [];
            }

            carrinho.push(produtoGatinho);

            localStorage.setItem("carrinhoDanygurumi", JSON.stringify(carrinho));

            atualizarCarrinhoFlutuante();

            mensagemCarrinhoGatinho.textContent =
                "♡ Gatinho Puff adicionado ao carrinho!";

        });
    }
}


/* =========================================
    TAPETES - ESCOLHA DOS MODELOS
========================================= */

const painelTapetes = document.querySelector("#painel-tapete");

if (painelTapetes) {

    const categoriasTapetes = painelTapetes.querySelector(
        ".categorias-tapetes"
    );

    const selecaoModelosTapete = painelTapetes.querySelector(
        "#selecao-modelos-tapete"
    );

    const tituloModelosTapete = painelTapetes.querySelector(
        "#titulo-modelos-tapete"
    );

    const gradeModelosTapete = painelTapetes.querySelector(
        "#grade-modelos-tapete"
    );

    const modelosTapetes = {

    redondo: [
        {
            nome: "Flor de Coqueiro",
            id: "redondo-flor-coqueiro",
            descricao: "Miolo, lateral e pétalas personalizáveis.",
            imagem: "imagens/tapete-flor-coqueiro2.jpg"
        },
        {
            nome: "Redondo em Camadas",
            id: "redondo-camadas",
            descricao: "Escolha até três cores ou uma só.",
            imagem: "imagens/tapete-redondo-camadas.jpg"
        }
    ],

        oval: [
            {
                nome: "Oval Bico de coracoes",
                id: "oval-bico-coracoes",
                descricao: "Tapete com bico de corações.",
                imagem: "imagens/tapete-oval-bico-coracoes.jpg"
            }
        ],

        retangular: [
            {
                nome: "Retangular Tricolor ",
                id: "retangular-tricolor",
                descricao: "Escolha até três cores ou uma só.",
                imagem: "imagens/tapete-retangular.jpg"
            }
        ],

        "meia-lua": [
            {
                nome: "Meia-lua",
                id: "meia-lua-duas-cores",
                descricao: "Escolha duas cores ou uma única cor.",
                imagem: "imagens/tapete-meia-lua.jpg"
            }
        ]

    };


    /* CLICAR NO FORMATO */

    painelTapetes.querySelectorAll(".card-categoria-tapete")
        .forEach(botao => {

            botao.addEventListener("click", function() {

                const formato = this.dataset.tipoTapete;
                const modelos = modelosTapetes[formato];

                if (!modelos) return;

                tituloModelosTapete.textContent =
                    "Tapetes " + formato.replace("-", "-");

                gradeModelosTapete.innerHTML = "";

                modelos.forEach(modelo => {

                    const card = document.createElement("button");

                    card.type = "button";
                    card.className = "card-modelo-tapete";

                    card.innerHTML = `
    <div class="imagem-modelo-tapete ${
        modelo.id === "retangular-tricolor" ||
        modelo.nome.toLowerCase().includes("corações")
            ? "imagem-modelo-reduzida"
            : ""
    }">
        <img src="${modelo.imagem}" alt="${modelo.nome}">
    </div>

    <h3>${modelo.nome}</h3>

    <p>${modelo.descricao}</p>

    <span class="texto-escolher-modelo">
        ESCOLHER MODELO →
    </span>
`;

                    gradeModelosTapete.appendChild(card);

                    card.addEventListener("click", function() {

                    
if (modelo.id === "redondo-flor-coqueiro") {
    selecaoModelosTapete.hidden = true;
    painelTapetes.querySelector(".voltar-categorias").hidden = true;

    const painelFlorCoqueiro = document.querySelector("#personalizador-flor-coqueiro");
    painelFlorCoqueiro.hidden = false;

    voltarAoTopo(painelFlorCoqueiro);

} else if (modelo.id === "redondo-camadas") {
    selecaoModelosTapete.hidden = true;
    painelTapetes.querySelector(".voltar-categorias").hidden = true;

    const painelRedondoCamadas = document.querySelector("#personalizador-redondo-camadas");
    painelRedondoCamadas.hidden = false;

    voltarAoTopo(painelRedondoCamadas);

} else if (modelo.id === "oval-bico-coracoes") {

    selecaoModelosTapete.hidden = true;

    painelTapetes.querySelector(".voltar-categorias").hidden = true;

    const painelOvalCoracoes = document.querySelector(
        "#personalizador-oval-coracoes"
    );

    if (!painelOvalCoracoes) {
        console.error("Painel do Tapete Oval Bico de Corações não encontrado!");
        return;
    }

    painelOvalCoracoes.hidden = false;

    voltarAoTopo(painelOvalCoracoes);

    console.log("Tapete Oval Bico de Corações aberto com sucesso!");
}

else if (modelo.id === "retangular-tricolor") {

    selecaoModelosTapete.hidden = true;

    painelTapetes.querySelector(".voltar-categorias").hidden = true;

    const painelRetangular = document.querySelector(
        "#personalizador-retangular"
    );

    if (!painelRetangular) {
        console.error("Painel do Tapete Retangular não encontrado!");
        return;
    }

    painelRetangular.hidden = false;

    voltarAoTopo(painelRetangular);

    console.log("Tapete Retangular Tricolor aberto com sucesso!");
}

else if (modelo.id === "meia-lua-duas-cores") {

    selecaoModelosTapete.hidden = true;

    painelTapetes.querySelector(".voltar-categorias").hidden = true;

    const painelMeiaLua = document.querySelector(
        "#personalizador-meia-lua"
    );

    if (!painelMeiaLua) {
        console.error("Painel do Tapete Meia-Lua não encontrado!");
        return;
    }

    painelMeiaLua.hidden = false;

    voltarAoTopo(painelMeiaLua);

    console.log("Tapete Meia-Lua aberto com sucesso!");
}
    



                    });

                });

                categoriasTapetes.hidden = true;
                selecaoModelosTapete.hidden = false;

                voltarAoTopo(selecaoModelosTapete);

            });

        });


    /* VOLTAR AOS FORMATOS */

    const voltarFormatos = painelTapetes.querySelector(".voltar-modelos-tapetes");

    voltarFormatos.addEventListener("click", function() {

        selecaoModelosTapete.hidden = true;
        categoriasTapetes.hidden = false;

        

        voltarAoTopo(categoriasTapetes);

    });

}





/* =========================================
    TAPETE FLOR DE COQUEIRO - PERSONALIZAÇÃO
========================================= */

const painelFlorCoqueiro = document.querySelector("#personalizador-flor-coqueiro");

if (painelFlorCoqueiro) {

    const coresTapete = [
        { nome: "Rosa", cor: "#DDA0C8" },
        { nome: "Lilás", cor: "#B69AD9" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#7997E6" },
        { nome: "Azul escuro", cor: "#206ABC" },
        { nome: "Verde", cor: "#85B88A" },
        { nome: "Verde claro", cor: "#B8D49A" },
        { nome: "Amarelo", cor: "#E8C56B" },
        { nome: "Laranja", cor: "#E99A62" },
        { nome: "Vermelho", cor: "#C95D70" },
        { nome: "Branco", cor: "#F5F0E8" },
        { nome: "Marrom", cor: "#98705A" },
        { nome: "Preto", cor: "#33313A" }
    ];

    const partesTapete = {
        miolo: document.querySelector("#miolo-coqueiro"),
        lateral: document.querySelector("#lateral-coqueiro"),
        petalas: document.querySelector("#petalas-coqueiro")
    };

    const paletasTapete = {
        miolo: document.querySelector("#cores-miolo-coqueiro"),
        lateral: document.querySelector("#cores-lateral-coqueiro"),
        petalas: document.querySelector("#cores-petalas-coqueiro")
    };

    const controlesTapete = painelFlorCoqueiro.querySelector(".controles-tapete");
    const escolhaFio = painelFlorCoqueiro.querySelector(".escolha-fio-coqueiro");
    const botoesFio = painelFlorCoqueiro.querySelectorAll(".botao-escolha-fio");

    const coresEscolhidas = {
        miolo: "#E8C56B",
        lateral: "#A9C77B",
        petalas: "#DDA0C8"
    };

    let modoCor = null;
    let fioEscolhido = null;

    const resumoTapete = document.querySelector("#resumo-flor-coqueiro");
    const botaoUmaCor = document.querySelector("#tapete-uma-cor");

    // PREÇO DO TAPETE
    const precoTapete = document.createElement("p");
    precoTapete.className = "preco-atual-tapete";
    precoTapete.textContent = "Escolha seu fio para ver o preço.";

    escolhaFio.appendChild(precoTapete);

    // ESCOLHA DO MODO DE CORES
    const escolhaModoCores = document.createElement("div");
    escolhaModoCores.className = "escolha-modo-cores";
    escolhaModoCores.innerHTML = `
        <span>✧ COMO VOCÊ QUER AS CORES? ✧</span>

        <div class="botoes-modo-cores">
            <button type="button" data-modo="unica">
                Uma cor só
            </button>

            <button type="button" data-modo="colorido">
                Colorido
            </button>
        </div>
    `;

    escolhaFio.appendChild(escolhaModoCores);

    const botoesModo = escolhaModoCores.querySelectorAll("button");

    // ESCONDE AS OPÇÕES ATÉ ESCOLHER O FIO
    controlesTapete.hidden = true;
    escolhaModoCores.hidden = true;
    botaoUmaCor.hidden = true;

    function atualizarResumoTapete() {

        if (fioEscolhido === "natural") {
            resumoTapete.innerHTML = `
                <strong>Seu tapete:</strong>
                <p>Barroco Natural nº 6</p>
                <p>Cor natural do fio</p>
            `;
            return;
        }

        if (modoCor === "unica") {
            const cor = coresTapete.find(c => c.cor === coresEscolhidas.petalas);

            resumoTapete.innerHTML = `
                <strong>Suas cores escolhidas:</strong>
                <p>Tapete inteiro: ${cor ? cor.nome : "Cor selecionada"}</p>
            `;
            return;
        }

        resumoTapete.innerHTML = `
            <strong>Suas cores escolhidas:</strong>
            <p>Miolo: ${coresTapete.find(c => c.cor === coresEscolhidas.miolo)?.nome}</p>
            <p>Lateral: ${coresTapete.find(c => c.cor === coresEscolhidas.lateral)?.nome}</p>
            <p>Pétalas: ${coresTapete.find(c => c.cor === coresEscolhidas.petalas)?.nome}</p>
        `;
    }

    function aplicarCor(parte, cor) {

        if (modoCor === "unica") {
            Object.keys(partesTapete).forEach(nome => {
                coresEscolhidas[nome] = cor;
                partesTapete[nome].setAttribute("fill", cor);
            });
        } else {
            coresEscolhidas[parte] = cor;
            partesTapete[parte].setAttribute("fill", cor);
        }

        atualizarResumoTapete();

        painelFlorCoqueiro.querySelectorAll(".paleta-tapete button").forEach(botao => {
            botao.classList.toggle(
                "cor-selecionada",
                botao.dataset.cor === cor &&
                (
                    modoCor === "unica" ||
                    botao.closest(".paleta-tapete") === paletasTapete[parte]
                )
            );
        });
    }

    // CRIA AS PALETAS DE CORES
    Object.keys(paletasTapete).forEach(parte => {

        coresTapete.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "amostra-cor-tapete";
            botao.dataset.cor = item.cor;
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);
            botao.style.backgroundColor = item.cor;

            botao.addEventListener("click", function() {
                aplicarCor(parte, item.cor);
            });

            paletasTapete[parte].appendChild(botao);
        });
    });

    // ESCOLHA DO FIO
    botoesFio.forEach(botao => {

        botao.addEventListener("click", function() {

            fioEscolhido = this.dataset.fio;

            botoesFio.forEach(item => item.classList.remove("ativo"));
            this.classList.add("ativo");

            if (fioEscolhido === "natural") {

                modoCor = null;

                precoTapete.textContent = "Preço: R$ 249,90";

                escolhaModoCores.hidden = true;
                controlesTapete.hidden = true;
                botaoUmaCor.hidden = true;

                Object.keys(partesTapete).forEach(parte => {
                    partesTapete[parte].setAttribute("fill", "#E8DCC5");
                });

                atualizarResumoTapete();

            } else {

                precoTapete.textContent = "Preço: R$ 269,90";

                escolhaModoCores.hidden = false;
                controlesTapete.hidden = true;
                botaoUmaCor.hidden = true;

                modoCor = null;
            }
        });
    });

    // ESCOLHA ENTRE UMA COR OU COLORIDO
    botoesModo.forEach(botao => {

        botao.addEventListener("click", function() {

            modoCor = this.dataset.modo;

            botoesModo.forEach(item => item.classList.remove("ativo"));
            this.classList.add("ativo");

            controlesTapete.hidden = false;
            botaoUmaCor.hidden = true;

            paletasTapete.miolo.parentElement.hidden = false;
            paletasTapete.lateral.parentElement.hidden = modoCor === "unica";
            paletasTapete.petalas.parentElement.hidden = modoCor === "unica";

            if (modoCor === "unica") {
                aplicarCor("petalas", coresEscolhidas.petalas);
            } else {
                atualizarResumoTapete();
            }
        });
    });


    atualizarResumoTapete();

    
// BOTÃO ADICIONAR AO CARRINHO
const botaoAdicionarTapete = painelFlorCoqueiro.querySelector("#adicionar-tapete-coqueiro");
const mensagemCarrinhoTapete = painelFlorCoqueiro.querySelector("#mensagem-carrinho-tapete");

if (botaoAdicionarTapete && mensagemCarrinhoTapete) {

    botaoAdicionarTapete.addEventListener("click", function() {

        if (!fioEscolhido) {
            mensagemCarrinhoTapete.textContent = "♡ Escolha primeiro o tipo de fio!";
            return;
        }

        if (fioEscolhido === "maxcolor" && !modoCor) {
            mensagemCarrinhoTapete.textContent = "♡ Escolha como deseja personalizar as cores!";
            return;
        }

        const nomeFio = fioEscolhido === "natural"
            ? "Barroco Natural nº 6"
            : "Barroco Maxcolor nº 6";

        const produtoTapete = {
            id: Date.now(),
            produto: "Tapete Flor de Coqueiro",
            previewSVG: painelFlorCoqueiro.querySelector("#svg-flor-coqueiro").outerHTML,
            fio: nomeFio,
            modoCores: fioEscolhido === "natural"
                ? "Cor natural do fio"
                : modoCor === "unica" ? "Uma cor só" : "Colorido",
            corMiolo: fioEscolhido === "natural"
                ? "Cor natural do fio"
                : coresTapete.find(c => c.cor === coresEscolhidas.miolo)?.nome,
            corLateral: fioEscolhido === "natural"
                ? "Cor natural do fio"
                : coresTapete.find(c => c.cor === coresEscolhidas.lateral)?.nome,
            corPetalas: fioEscolhido === "natural"
                ? "Cor natural do fio"
                : coresTapete.find(c => c.cor === coresEscolhidas.petalas)?.nome,
            tamanho: "Aproximadamente 120 cm",
            preco: fioEscolhido === "natural" ? 249.90 : 269.90
        };

        let carrinho = [];

        try {
            carrinho = JSON.parse(
                localStorage.getItem("carrinhoDanygurumi")
            ) || [];
        } catch (erro) {
            carrinho = [];
        }

        carrinho.push(produtoTapete);

        localStorage.setItem(
            "carrinhoDanygurumi",
            JSON.stringify(carrinho)
        );

        atualizarCarrinhoFlutuante();

        mensagemCarrinhoTapete.textContent =
            "♡ Tapete Flor de Coqueiro adicionado ao carrinho!";
    });

}


    /* VOLTAR PARA OS MODELOS */

    const voltarListaModelos = painelFlorCoqueiro.querySelector(".voltar-lista-modelos-tapete");

    voltarListaModelos.addEventListener("click", function() {
        painelFlorCoqueiro.hidden = true;
        document.querySelector("#selecao-modelos-tapete").hidden = false;
        voltarAoTopo(document.querySelector("#selecao-modelos-tapete"));
    });

}



/* =========================================
    VOLTAR DA FLOR PUFF PARA MODELOS
========================================= */

const voltarEscolhaFlor = document.querySelector(".voltar-escolha-modelos-chaveiro");

if (voltarEscolhaFlor) {
    voltarEscolhaFlor.addEventListener("click", function() {

        document.querySelector("#painel-chaveiro").hidden = true;
        document.querySelector("#selecao-modelos-chaveiro").hidden = false;

        voltarAoTopo(document.querySelector("#selecao-modelos-chaveiro"));

    });
}




/* =========================================
    DANYGURUMI — TAPETE REDONDO EM CAMADAS
    PERSONALIZAÇÃO DAS 14 CAMADAS
========================================= */

(function () {

    const painelRedondoCamadas = document.querySelector(
        "#personalizador-redondo-camadas"
    );

    if (!painelRedondoCamadas) return;

    // =====================================
    // 1. PALETA DE CORES
    // =====================================

    const coresCamadas = [
        { nome: "Rosa", cor: "#DDA0C8" },
        { nome: "Lilás", cor: "#B69AD9" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#7997E6" },
        { nome: "Azul escuro", cor: "#206ABC" },
        { nome: "Verde", cor: "#85B88A" },
        { nome: "Verde claro", cor: "#B8D49A" },
        { nome: "Amarelo", cor: "#E8C56B" },
        { nome: "Laranja", cor: "#E99A62" },
        { nome: "Vermelho", cor: "#C95D70" },
        { nome: "Branco", cor: "#F5F0E8" },
        { nome: "Areia", cor: "#D8C2A0" },
        { nome: "Castanho", cor: "#98705A" },
        { nome: "Marrom café", cor: "#4B3028" },
        { nome: "Preto", cor: "#33313A" }
    ];

    // =====================================
    // 2. DISTRIBUIÇÃO DAS 14 CAMADAS
    // =====================================

    const gruposCamadas = {
        centro: [1, 5, 8, 11],
        meio: [2, 4, 7, 10, 13],
        externa: [3, 6, 9, 12, 14]
    };

    const elementosCamadas = {};

    for (let i = 1; i <= 14; i++) {
        elementosCamadas[i] = painelRedondoCamadas.querySelector(
            `#camada-${i}`
        );
    }

    if (Object.values(elementosCamadas).some(el => !el)) {
        console.error(
            "Danygurumi: não foram encontradas todas as 14 camadas do SVG."
        );
        return;
    }

    // =====================================
    // 3. ELEMENTOS DO PERSONALIZADOR
    // =====================================

    const paletasCamadas = {
        centro: painelRedondoCamadas.querySelector(
            "#cores-centro-camadas"
        ),
        meio: painelRedondoCamadas.querySelector(
            "#cores-meio-camadas"
        ),
        externa: painelRedondoCamadas.querySelector(
            "#cores-externa-camadas"
        )
    };

    const botoesFioCamadas = painelRedondoCamadas.querySelectorAll(
        ".opcao-fio-camadas"
    );

    const controlesCamadas = painelRedondoCamadas.querySelector(
        ".controles-tapete"
    );

    const botaoUmaCorCamadas = painelRedondoCamadas.querySelector(
        "#camadas-uma-cor"
    );

    const resumoCamadas = painelRedondoCamadas.querySelector(
        "#resumo-redondo-camadas"
    );

    const precoCamadas = painelRedondoCamadas.querySelector(
        "#preco-redondo-camadas"
    );

    const nomeFioCamadas = painelRedondoCamadas.querySelector(
        "#nome-fio-redondo-camadas"
    );

    const botaoAdicionarCamadas = painelRedondoCamadas.querySelector(
        "#adicionar-redondo-camadas"
    );

    const mensagemCamadas = painelRedondoCamadas.querySelector(
        "#mensagem-carrinho-redondo-camadas"
    );

    const svgCamadas = painelRedondoCamadas.querySelector(
        "#svg-redondo-camadas"
    );

    // =====================================
    // 4. ESTADO INICIAL
    // =====================================

    let fioCamadasEscolhido = null;
    let modoUmaCorCamadas = false;

    const coresEscolhidasCamadas = {
        centro: "#D8C2A0",
        meio: "#98705A",
        externa: "#4B3028"
    };

    const corNaturalCamadas = "#E8DCC5";

    // Esconder personalização até escolher o fio.

    if (controlesCamadas) {
        controlesCamadas.hidden = true;
    }

    if (botaoUmaCorCamadas) {
        botaoUmaCorCamadas.hidden = true;
    }

    // =====================================
    // 5. APLICAR COR NAS CAMADAS
    // =====================================

    function pintarCamada(numero, cor) {

        const elemento = elementosCamadas[numero];

        if (!elemento) return;

        if (numero === 1) {
            elemento.setAttribute("fill", cor);
        } else {
            elemento.setAttribute("stroke", cor);
        }
    }

    function aplicarCoresAtuais() {

        if (fioCamadasEscolhido === "natural") {

            for (let i = 1; i <= 14; i++) {
                pintarCamada(i, corNaturalCamadas);
            }

            return;
        }

        if (modoUmaCorCamadas) {

            for (let i = 1; i <= 14; i++) {
                pintarCamada(
                    i,
                    coresEscolhidasCamadas.centro
                );
            }

            return;
        }

        Object.keys(gruposCamadas).forEach(grupo => {

            gruposCamadas[grupo].forEach(numero => {

                pintarCamada(
                    numero,
                    coresEscolhidasCamadas[grupo]
                );

            });

        });

    }

    // =====================================
    // 6. SELECIONAR UMA COR
    // =====================================

    function aplicarCorCamadas(grupo, cor) {

        coresEscolhidasCamadas[grupo] = cor;

        aplicarCoresAtuais();

        atualizarResumoCamadas();
        atualizarSelecaoPaletasCamadas();

    }

    // =====================================
    // 7. ATUALIZAR RESUMO DAS CORES
    // =====================================

    function nomeCor(cor) {

        const encontrada = coresCamadas.find(
            item => item.cor === cor
        );

        return encontrada ? encontrada.nome : "Cor selecionada";
    }

    function atualizarResumoCamadas() {

        if (!resumoCamadas) return;

        if (fioCamadasEscolhido === "natural") {

            resumoCamadas.innerHTML = `
                <strong>Seu tapete:</strong>
                <p>Barroco Natural nº 6</p>
                <p>Cor natural do fio nas 14 camadas.</p>
            `;

            return;
        }

        if (modoUmaCorCamadas) {

            resumoCamadas.innerHTML = `
                <strong>Suas cores escolhidas:</strong>
                <p>Tapete inteiro: ${nomeCor(
                    coresEscolhidasCamadas.centro
                )}</p>
                <p>Mesma cor nas 14 camadas.</p>
            `;

            return;
        }

        resumoCamadas.innerHTML = `
            <strong>Suas cores escolhidas:</strong>

            <p>
                Cor 1 — ${nomeCor(coresEscolhidasCamadas.centro)}
                <small>Camadas 1, 5, 8 e 11</small>
            </p>

            <p>
                Cor 2 — ${nomeCor(coresEscolhidasCamadas.meio)}
                <small>Camadas 2, 4, 7, 10 e 13</small>
            </p>

            <p>
                Cor 3 — ${nomeCor(coresEscolhidasCamadas.externa)}
                <small>Camadas 3, 6, 9, 12 e 14</small>
            </p>
        `;

    }

    // =====================================
    // 8. DESTAQUE DA COR SELECIONADA
    // =====================================

    function atualizarSelecaoPaletasCamadas() {

        Object.keys(paletasCamadas).forEach(grupo => {

            const paleta = paletasCamadas[grupo];

            if (!paleta) return;

            paleta.querySelectorAll("button").forEach(botao => {

                const corSelecionada = modoUmaCorCamadas
                    ? coresEscolhidasCamadas.centro
                    : coresEscolhidasCamadas[grupo];

                botao.classList.toggle(
                    "selecionado",
                    botao.dataset.cor === corSelecionada
                );

            });

        });

    }

    // =====================================
    // 9. CRIAR BOTÕES DAS PALETAS
    // =====================================

    Object.keys(paletasCamadas).forEach(grupo => {

        const paleta = paletasCamadas[grupo];

        if (!paleta) return;

        paleta.innerHTML = "";

        coresCamadas.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "amostra-cor-tapete";

            botao.dataset.cor = item.cor;
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);

            botao.style.backgroundColor = item.cor;

            botao.addEventListener("click", function () {

                if (!fioCamadasEscolhido ||
                    fioCamadasEscolhido !== "maxcolor") {
                    return;
                }

                aplicarCorCamadas(grupo, item.cor);

            });

            paleta.appendChild(botao);

        });

    });

    // =====================================
    // 10. ESCOLHA DO FIO
    // =====================================

    botoesFioCamadas.forEach(botao => {

        botao.addEventListener("click", function () {

            fioCamadasEscolhido = this.dataset.fio;

            modoUmaCorCamadas = false;

            botoesFioCamadas.forEach(item => {
                item.classList.remove("ativo", "selecionado");
            });

            this.classList.add("ativo", "selecionado");

            const preco = Number(this.dataset.preco);

            precoCamadas.textContent = preco.toLocaleString(
                "pt-BR",
                {
                    style: "currency",
                    currency: "BRL"
                }
            );

            nomeFioCamadas.textContent =
                this.querySelector("strong").textContent;

            mensagemCamadas.textContent = "";

            if (fioCamadasEscolhido === "natural") {

                controlesCamadas.hidden = true;
                botaoUmaCorCamadas.hidden = true;

                aplicarCoresAtuais();

                atualizarResumoCamadas();

            } else {

                controlesCamadas.hidden = false;
                botaoUmaCorCamadas.hidden = false;

                botaoUmaCorCamadas.textContent =
                    "✧ TAPETE INTEIRO DE UMA COR";

                painelRedondoCamadas.querySelectorAll(
                    ".controle-cor-tapete"
                ).forEach(controle => {
                    controle.hidden = false;
                });

                aplicarCoresAtuais();

                atualizarResumoCamadas();
                atualizarSelecaoPaletasCamadas();

            }

        });

    });

    // =====================================
    // 11. TAPETE INTEIRO DE UMA COR
    // =====================================

    botaoUmaCorCamadas.addEventListener("click", function () {

        if (fioCamadasEscolhido !== "maxcolor") {
            return;
        }

        modoUmaCorCamadas = !modoUmaCorCamadas;

        const controleMeio = paletasCamadas.meio.closest(
            ".controle-cor-tapete"
        );

        const controleExterna = paletasCamadas.externa.closest(
            ".controle-cor-tapete"
        );

        if (modoUmaCorCamadas) {

            controleMeio.hidden = true;
            controleExterna.hidden = true;

            this.textContent = "✧ VOLTAR ÀS TRÊS CORES";

        } else {

            controleMeio.hidden = false;
            controleExterna.hidden = false;

            this.textContent = "✧ TAPETE INTEIRO DE UMA COR";

        }

        aplicarCoresAtuais();

        atualizarResumoCamadas();
        atualizarSelecaoPaletasCamadas();

    });

    // =====================================
    // 12. ADICIONAR AO CARRINHO
    // =====================================

    botaoAdicionarCamadas.addEventListener("click", function () {

        if (!fioCamadasEscolhido) {

            mensagemCamadas.textContent =
                "♡ Escolha primeiro o tipo de fio!";

            return;
        }

        const botaoFioAtivo = painelRedondoCamadas.querySelector(
            ".opcao-fio-camadas.ativo"
        );

        if (!botaoFioAtivo) return;

        const preco = Number(botaoFioAtivo.dataset.preco);

        const nomeFio = botaoFioAtivo.querySelector(
            "strong"
        ).textContent;

        const natural = fioCamadasEscolhido === "natural";

        const cor1 = natural
            ? "Cor natural do fio"
            : nomeCor(coresEscolhidasCamadas.centro);

        const cor2 = natural
            ? "Cor natural do fio"
            : modoUmaCorCamadas
                ? cor1
                : nomeCor(coresEscolhidasCamadas.meio);

        const cor3 = natural
            ? "Cor natural do fio"
            : modoUmaCorCamadas
                ? cor1
                : nomeCor(coresEscolhidasCamadas.externa);

        const produtoCamadas = {

            id: Date.now(),

            produto: "Tapete Redondo em Camadas",

            previewSVG: svgCamadas.outerHTML,

            fio: nomeFio,

            modoCores: natural
                ? "Cor natural do fio"
                : modoUmaCorCamadas
                    ? "Uma cor só"
                    : "Três grupos de cores",

            corCentro: cor1,
            corMeio: cor2,
            corExterna: cor3,

            distribuicaoCores: {
                cor1: "Camadas 1, 5, 8 e 11",
                cor2: "Camadas 2, 4, 7, 10 e 13",
                cor3: "Camadas 3, 6, 9, 12 e 14"
            },

            tamanho: "Aproximadamente 120 cm",

            preco: preco

        };

        let carrinho = [];

        try {

            carrinho = JSON.parse(
                localStorage.getItem("carrinhoDanygurumi")
            ) || [];

            if (!Array.isArray(carrinho)) {
                carrinho = [];
            }

        } catch (erro) {

            carrinho = [];

        }

        carrinho.push(produtoCamadas);

        localStorage.setItem(
            "carrinhoDanygurumi",
            JSON.stringify(carrinho)
        );

        if (typeof atualizarCarrinhoFlutuante === "function") {
            atualizarCarrinhoFlutuante();
        }

        mensagemCamadas.textContent =
            "♡ Tapete Redondo em Camadas adicionado ao carrinho!";

    });

    // =====================================
    // 13. VOLTAR AOS MODELOS
    // =====================================

    const voltarModelosCamadas = painelRedondoCamadas.querySelector(
        ".voltar-lista-modelos-tapete"
    );

    voltarModelosCamadas.addEventListener("click", function () {

        painelRedondoCamadas.hidden = true;

        const selecaoModelos = document.querySelector(
            "#selecao-modelos-tapete"
        );

        if (selecaoModelos) {

            selecaoModelos.hidden = false;

            if (typeof voltarAoTopo === "function") {
                voltarAoTopo(selecaoModelos);
            } else {
                selecaoModelos.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        }

    });

})();


/* =========================================
    DANYGURUMI — TAPETE OVAL BICO DE CORAÇÕES
    PERSONALIZAÇÃO, CORES E CARRINHO
========================================= */

(function () {

    const painel = document.querySelector(
        "#personalizador-oval-coracoes"
    );

    if (!painel) return;

    console.log("Tapete Oval Bico de Corações iniciado! ♡");

    // =====================================
    // 1. CORES DISPONÍVEIS
    // =====================================

    const coresOval = [
        { nome: "Rosa", cor: "#DDA0C8" },
        { nome: "Lilás", cor: "#B69AD9" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#7997E6" },
        { nome: "Azul escuro", cor: "#206ABC" },
        { nome: "Verde", cor: "#85B88A" },
        { nome: "Verde claro", cor: "#B8D49A" },
        { nome: "Amarelo", cor: "#E8C56B" },
        { nome: "Laranja", cor: "#E99A62" },
        { nome: "Vermelho", cor: "#C95D70" },
        { nome: "Branco", cor: "#F5F0E8" },
        { nome: "Areia", cor: "#D8C2A0" },
        { nome: "Castanho", cor: "#98705A" },
        { nome: "Marrom café", cor: "#4B3028" },
        { nome: "Preto", cor: "#33313A" }
    ];

    const corNatural = "#E8D9C2";

    // =====================================
    // 2. ELEMENTOS DO SVG
    // =====================================

    const svg = painel.querySelector(
        "#svg-tapete-oval-coracoes"
    );

    const base = painel.querySelector(
        "#oval-base-coracoes"
    );

    const texturaBase = painel.querySelector(
        "#textura-base-coracoes"
    );

    const coracoes = painel.querySelector(
        "#borda-coracoes"
    );

    if (!svg || !base || !texturaBase || !coracoes) {
        console.error(
            "Oval: confira os IDs do SVG: svg-tapete-oval-coracoes, oval-base-coracoes, textura-base-coracoes e borda-coracoes."
        );
        return;
    }

    // =====================================
    // 3. ELEMENTOS DO PERSONALIZADOR
    // =====================================

    const paletas = {
        base: painel.querySelector("#cores-base-coracoes"),
        coracoes: painel.querySelector("#cores-borda-coracoes")
    };

    const controles = painel.querySelector(
        ".controles-tapete"
    );

    const escolhaFio = painel.querySelector(
        ".escolha-fio-coqueiro"
    );

    const botoesFio = painel.querySelectorAll(
        ".botao-escolha-fio"
    );

    const botaoUmaCor = painel.querySelector(
        "#tapete-uma-cor-coracoes"
    );

    const resumo = painel.querySelector(
        "#resumo-oval-coracoes"
    );

    const botaoAdicionar = painel.querySelector(
        "#adicionar-tapete-coracoes"
    );

    const mensagem = painel.querySelector(
        "#mensagem-carrinho-coracoes"
    );

    const precoNatural = painel.querySelector(
        "#preco-fio-natural-coracoes"
    );

    const precoMaxcolor = painel.querySelector(
        "#preco-fio-maxcolor-coracoes"
    );

    // =====================================
    // 4. ESTADO INICIAL
    // =====================================

    let fioEscolhido = null;
    let modoUmaCor = false;

    const coresEscolhidas = {
        base: corNatural,
        coracoes: "#C95D70"
    };

    if (controles) controles.hidden = true;
    if (botaoUmaCor) botaoUmaCor.hidden = true;

    // =====================================
    // 5. FUNÇÕES AUXILIARES
    // =====================================

    function nomeCor(cor) {

        const encontrada = coresOval.find(
            item => item.cor.toUpperCase() === cor.toUpperCase()
        );

        return encontrada ? encontrada.nome : "Cor selecionada";
    }

    function obterPreco(elemento) {

        if (!elemento) return null;

        const valor = elemento.dataset.preco ||
            elemento.textContent.match(/[\d.,]+/)?.[0];

        if (!valor) return null;

        const numero = Number(
            valor.replace(/\./g, "").replace(",", ".")
        );

        return Number.isFinite(numero) && numero > 0
            ? numero
            : null;
    }

    function aplicarCorBase(cor) {

        base.setAttribute("fill", cor);
        coresEscolhidas.base = cor;

    }

    function aplicarCorCoracoes(cor) {

        coracoes.setAttribute("fill", cor);
        coracoes.setAttribute("stroke", corNatural);

        coresEscolhidas.coracoes = cor;

    }

    // =====================================
    // 6. APLICAR AS CORES ESCOLHIDAS
    // =====================================

    function aplicarCores() {

        if (fioEscolhido === "natural") {

            aplicarCorBase(corNatural);
            aplicarCorCoracoes(corNatural);

            return;
        }

        aplicarCorBase(coresEscolhidas.base);
        aplicarCorCoracoes(
            modoUmaCor
                ? coresEscolhidas.base
                : coresEscolhidas.coracoes
        );

    }

    // =====================================
    // 7. ATUALIZAR RESUMO
    // =====================================

    function atualizarResumo() {

        if (!resumo) return;

        if (fioEscolhido === "natural") {

            resumo.innerHTML = `
                <strong>Seu tapete:</strong>
                <p>Barroco Natural</p>
                <p>Base e corações na cor natural do fio.</p>
                <p>18 corações na borda.</p>
            `;

            return;
        }

        if (modoUmaCor) {

            resumo.innerHTML = `
                <strong>Suas cores escolhidas:</strong>
                <p>Tapete inteiro: ${nomeCor(coresEscolhidas.base)}</p>
                <p>Base e 18 corações na mesma cor.</p>
            `;

            return;
        }

        resumo.innerHTML = `
            <strong>Suas cores escolhidas:</strong>
            <p>Base: ${nomeCor(coresEscolhidas.base)}</p>
            <p>18 corações: ${nomeCor(coresEscolhidas.coracoes)}</p>
        `;

    }

    // =====================================
    // 8. DESTAQUE DAS CORES SELECIONADAS
    // =====================================

    function atualizarSelecaoPaletas() {

        Object.keys(paletas).forEach(parte => {

            const paleta = paletas[parte];

            if (!paleta) return;

            paleta.querySelectorAll("button").forEach(botao => {

                const corAtual = modoUmaCor
                    ? coresEscolhidas.base
                    : coresEscolhidas[parte];

                botao.classList.toggle(
                    "cor-selecionada",
                    botao.dataset.cor === corAtual
                );

            });

        });

    }

    // =====================================
    // 9. CRIAR AS PALETAS
    // =====================================

    Object.keys(paletas).forEach(parte => {

        const paleta = paletas[parte];

        if (!paleta) {
            console.error(
                "Oval: paleta não encontrada para " + parte
            );
            return;
        }

        paleta.innerHTML = "";

        coresOval.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "amostra-cor-tapete";

            botao.dataset.cor = item.cor;
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);

            botao.style.backgroundColor = item.cor;

            botao.addEventListener("click", function () {

                if (fioEscolhido !== "maxcolor") return;

                if (modoUmaCor) {

                    coresEscolhidas.base = item.cor;
                    coresEscolhidas.coracoes = item.cor;

                } else {

                    coresEscolhidas[parte] = item.cor;

                }

                aplicarCores();
                atualizarResumo();
                atualizarSelecaoPaletas();

            });

            paleta.appendChild(botao);

        });

    });

    // =====================================
    // 10. ESCOLHA DO FIO
    // =====================================

    botoesFio.forEach(botao => {

        botao.addEventListener("click", function () {

            fioEscolhido = this.dataset.fio;

            botoesFio.forEach(item => {
                item.classList.remove("ativo");
            });

            this.classList.add("ativo");

            if (mensagem) mensagem.textContent = "";

            modoUmaCor = false;

            if (botaoUmaCor) {
                botaoUmaCor.textContent =
                    "✧ TAPETE INTEIRO DE UMA COR";
            }

            if (fioEscolhido === "natural") {

                if (controles) controles.hidden = true;
                if (botaoUmaCor) botaoUmaCor.hidden = true;

                aplicarCores();
                atualizarResumo();

                return;
            }

            if (fioEscolhido === "maxcolor") {

                if (controles) controles.hidden = false;
                if (botaoUmaCor) botaoUmaCor.hidden = false;

                aplicarCores();
                atualizarResumo();
                atualizarSelecaoPaletas();

            }

        });

    });

    // =====================================
    // 11. TAPETE INTEIRO DE UMA COR
    // =====================================

    if (botaoUmaCor) {

        botaoUmaCor.addEventListener("click", function () {

            if (fioEscolhido !== "maxcolor") return;

            modoUmaCor = !modoUmaCor;

            this.textContent = modoUmaCor
                ? "✧ VOLTAR ÀS DUAS CORES"
                : "✧ TAPETE INTEIRO DE UMA COR";

            aplicarCores();
            atualizarResumo();
            atualizarSelecaoPaletas();

            const controleCoracoes = paletas.coracoes
                ? paletas.coracoes.closest(".controle-cor-tapete")
                : null;

            if (controleCoracoes) {
                controleCoracoes.hidden = modoUmaCor;
            }

        });

    }

    // =====================================
    // 12. ADICIONAR AO CARRINHO
    // =====================================

    if (botaoAdicionar) {

        botaoAdicionar.addEventListener("click", function () {

            if (!fioEscolhido) {

                mensagem.textContent =
                    "♡ Escolha primeiro o tipo de fio!";

                return;
            }

            const botaoFioAtivo = painel.querySelector(
                ".botao-escolha-fio.ativo"
            );

            const preco = fioEscolhido === "natural" ? 75 : 85;

        
            

            const nomeFio = fioEscolhido === "natural"
                ? "Barroco Natural"
                : "Barroco Maxcolor";

            const produto = {

                id: Date.now(),

                produto: "Tapete Oval Bico de Corações",

                previewSVG: svg.outerHTML,

                fio: nomeFio,

                modoCores: fioEscolhido === "natural"
                    ? "Cor natural do fio"
                    : modoUmaCor
                        ? "Uma cor só"
                        : "Duas cores",

                corBase: fioEscolhido === "natural"
                    ? "Cor natural do fio"
                    : nomeCor(coresEscolhidas.base),

                corCoracoes: fioEscolhido === "natural"
                    ? "Cor natural do fio"
                    : modoUmaCor
                        ? nomeCor(coresEscolhidas.base)
                        : nomeCor(coresEscolhidas.coracoes),

                quantidadeCoracoes: 18,

                tamanho: "80 × 50 cm",

                preco: preco

            };

            let carrinho = [];

            try {

                carrinho = JSON.parse(
                    localStorage.getItem("carrinhoDanygurumi")
                ) || [];

                if (!Array.isArray(carrinho)) {
                    carrinho = [];
                }

            } catch (erro) {

                carrinho = [];

            }

            carrinho.push(produto);

            localStorage.setItem(
                "carrinhoDanygurumi",
                JSON.stringify(carrinho)
            );

            if (typeof atualizarCarrinhoFlutuante === "function") {
                atualizarCarrinhoFlutuante();
            }

            mensagem.textContent =
                "♡ Tapete Oval Bico de Corações adicionado ao carrinho!";

        });

    }

    // =====================================
    // 13. VOLTAR AOS MODELOS
    // =====================================

    const voltarModelos = painel.querySelector(
        ".voltar-lista-modelos-tapete"
    );

    if (voltarModelos) {

        voltarModelos.addEventListener("click", function () {

            painel.hidden = true;

            const selecao = document.querySelector(
                "#selecao-modelos-tapete"
            );

            if (selecao) {

                selecao.hidden = false;
                voltarAoTopo(selecao);

            }

        });

    }

    // =====================================
    // 14. INICIALIZAÇÃO
    // =====================================

    aplicarCores();
    atualizarResumo();

})();




/* =========================================
    DANYGURUMI — KIT TAPETE RETANGULAR
    PERSONALIZAÇÃO, CORES E CARRINHO
========================================= */

(function () {

    const painel = document.querySelector(
        "#personalizador-retangular"
    );

    if (!painel) return;

    console.log("Kit Tapete Retangular iniciado! ♡");


    // =====================================
    // 1. CORES DISPONÍVEIS
    // =====================================

    const coresRetangular = [
        { nome: "Rosa", cor: "#DDA0C8" },
        { nome: "Lilás", cor: "#B69AD9" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#7997E6" },
        { nome: "Azul escuro", cor: "#206ABC" },
        { nome: "Verde", cor: "#85B88A" },
        { nome: "Verde claro", cor: "#B8D49A" },
        { nome: "Amarelo", cor: "#E8C56B" },
        { nome: "Laranja", cor: "#E99A62" },
        { nome: "Vermelho", cor: "#C95D70" },
        { nome: "Branco", cor: "#F5F0E8" },
        { nome: "Areia", cor: "#D8C2A0" },
        { nome: "Castanho", cor: "#98705A" },
        { nome: "Marrom café", cor: "#4B3028" },
        { nome: "Preto", cor: "#33313A" }
    ];

    const corNatural = "#E8D9C2";


    // =====================================
    // 2. ELEMENTOS DO SVG
    // =====================================

    const svg = painel.querySelector(
        "#svg-tapete-retangular"
    );

    const partesSVG = {
        centro: painel.querySelectorAll(
            ".cor-centro-retangular"
        ),

        faixas: painel.querySelectorAll(
            ".cor-faixas-retangular"
        ),

        corpo: painel.querySelectorAll(
            ".cor-corpo-retangular"
        ),

        bico: painel.querySelectorAll(
            ".cor-bico-retangular"
        )
    };

    if (
        !svg ||
        !partesSVG.centro.length ||
        !partesSVG.faixas.length ||
        !partesSVG.corpo.length ||
        !partesSVG.bico.length
    ) {
        console.error(
            "Retangular: confira o SVG e as classes de cores."
        );
        return;
    }


    // =====================================
    // 3. ELEMENTOS DO PERSONALIZADOR
    // =====================================

    const paletas = {
        centro: painel.querySelector(
            "#cores-centro-retangular"
        ),

        faixas: painel.querySelector(
            "#cores-faixas-retangular"
        ),

        corpo: painel.querySelector(
            "#cores-corpo-retangular"
        )
    };

    const controles = painel.querySelector(
        ".controles-tapete"
    );

    const escolhaFio = painel.querySelector(
        ".escolha-fio-coqueiro"
    );

    const botoesFio = painel.querySelectorAll(
        ".botao-escolha-fio"
    );

    const botaoUmaCor = painel.querySelector(
        "#tapete-uma-cor-retangular"
    );

    const resumo = painel.querySelector(
        "#resumo-retangular"
    );

    const botaoAdicionar = painel.querySelector(
        "#adicionar-tapete-retangular"
    );

    const mensagem = painel.querySelector(
        "#mensagem-carrinho-retangular"
    );

    const precoExibido = painel.querySelector(
    "#preco-exibido-retangular"
);


    // =====================================
    // 4. ESTADO INICIAL
    // =====================================

    let fioEscolhido = null;
    let modoUmaCor = false;

    const coresEscolhidas = {
        centro: "#D99A28",
        faixas: "#754326",
        corpo: corNatural
    };

    if (controles) controles.hidden = true;
    if (botaoUmaCor) botaoUmaCor.hidden = true;


    // =====================================
    // 5. FUNÇÕES AUXILIARES
    // =====================================

    function nomeCor(cor) {

        const encontrada = coresRetangular.find(
            item =>
                item.cor.toUpperCase() === cor.toUpperCase()
        );

        if (cor.toUpperCase() === corNatural.toUpperCase()) {
            return "Cru";
        }

        return encontrada
            ? encontrada.nome
            : "Cor selecionada";
    }


    function aplicarCor(elementos, cor, atributo = "fill") {

        elementos.forEach(elemento => {
            elemento.setAttribute(atributo, cor);
        });

    }


    // =====================================
    // 6. APLICAR CORES NO KIT
    // =====================================

    function aplicarCores() {

        if (fioEscolhido === "natural") {

            aplicarCor(partesSVG.centro, corNatural);
            aplicarCor(partesSVG.faixas, corNatural, "stroke");
            aplicarCor(partesSVG.corpo, corNatural);
            aplicarCor(partesSVG.bico, corNatural, "stroke");

            return;
        }

        const corCentro = coresEscolhidas.centro;
        const corFaixas = modoUmaCor
            ? corCentro
            : coresEscolhidas.faixas;

        const corCorpo = modoUmaCor
            ? corCentro
            : coresEscolhidas.corpo;

        aplicarCor(partesSVG.centro, corCentro);

        aplicarCor(
            partesSVG.faixas,
            corFaixas,
            "stroke"
        );

        aplicarCor(partesSVG.corpo, corCorpo);

        aplicarCor(
            partesSVG.bico,
            corCorpo,
            "stroke"
        );

    }


    // =====================================
    // 7. ATUALIZAR RESUMO
    // =====================================

    
function atualizarResumo() {

    if (!resumo) return;

    const preco = fioEscolhido === "natural" ? 230 : 270;

    if (fioEscolhido === "natural") {

        resumo.innerHTML = `
            <strong>Seu kit:</strong>
            <p>Fio Barroco Natural</p>
            <p>As três peças na cor natural do fio.</p>
            <p>01 passadeira + 02 tapetes menores.</p>
            <p><strong>Valor do kit: R$ ${preco},00</strong></p>
        `;

        return;
    }

    if (modoUmaCor) {

        resumo.innerHTML = `
            <strong>Suas cores escolhidas:</strong>
            <p>Kit inteiro: ${nomeCor(coresEscolhidas.centro)}</p>
            <p>Carreiras 1, 2, 3, 4, 5, 6 e 7 na mesma cor.</p>
            <p>As três peças terão essa combinação.</p>
            <p><strong>Valor do kit: R$ ${preco},00</strong></p>
        `;

        return;
    }

    resumo.innerHTML = `
        <strong>Suas cores escolhidas:</strong>
        <p>Cor 1 — Carreiras 1, 4 e 6: ${nomeCor(coresEscolhidas.centro)}</p>
        <p>Cor 2 — Carreiras 2 e 5: ${nomeCor(coresEscolhidas.faixas)}</p>
        <p>Cor 3 — Carreiras 3 e 7 (bico): ${nomeCor(coresEscolhidas.corpo)}</p>
        <p>As três peças terão essa combinação.</p>
        <p><strong>Valor do kit: R$ ${preco},00</strong></p>
    `;
}



    // =====================================
    // 8. DESTAQUE DAS CORES SELECIONADAS
    // =====================================

    function atualizarSelecaoPaletas() {

        Object.keys(paletas).forEach(parte => {

            const paleta = paletas[parte];

            if (!paleta) return;

            paleta.querySelectorAll("button").forEach(botao => {

                const corAtual = modoUmaCor
                    ? coresEscolhidas.centro
                    : coresEscolhidas[parte];

                botao.classList.toggle(
                    "cor-selecionada",
                    botao.dataset.cor === corAtual
                );

            });

        });

    }


    // =====================================
    // 9. MOSTRAR OU ESCONDER PALETAS
    // =====================================

    function atualizarControlesCores() {

        Object.keys(paletas).forEach(parte => {

            const paleta = paletas[parte];

            if (!paleta) return;

            const controle = paleta.closest(
                ".controle-cor-tapete"
            );

            if (controle) {
                controle.hidden =
                    modoUmaCor && parte !== "centro";
            }

        });

    }


    // =====================================
    // 10. CRIAR AS PALETAS
    // =====================================

    Object.keys(paletas).forEach(parte => {

        const paleta = paletas[parte];

        if (!paleta) {
            console.error(
                "Retangular: paleta não encontrada para " + parte
            );
            return;
        }

        paleta.innerHTML = "";

        coresRetangular.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "amostra-cor-tapete";

            botao.dataset.cor = item.cor;
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);

            botao.style.backgroundColor = item.cor;

            botao.addEventListener("click", function () {

                if (fioEscolhido !== "maxcolor") return;

                if (modoUmaCor) {

                    coresEscolhidas.centro = item.cor;
                    coresEscolhidas.faixas = item.cor;
                    coresEscolhidas.corpo = item.cor;

                } else {

                    coresEscolhidas[parte] = item.cor;

                }

                aplicarCores();
                atualizarResumo();
                atualizarSelecaoPaletas();

            });

            paleta.appendChild(botao);

        });

    });


    // =====================================
    // 11. ESCOLHA DO FIO
    // =====================================

    botoesFio.forEach(botao => {

        botao.addEventListener("click", function () {

            fioEscolhido = this.dataset.fio;

            botoesFio.forEach(item => {
                item.classList.remove("ativo");
            });

            this.classList.add("ativo");

            if (mensagem) mensagem.textContent = "";

            modoUmaCor = false;

            if (botaoUmaCor) {
                botaoUmaCor.textContent =
                    "✧ KIT INTEIRO DE UMA COR";
            }

            atualizarControlesCores();

            if (fioEscolhido === "natural") {

                if (controles) controles.hidden = true;
                if (botaoUmaCor) botaoUmaCor.hidden = true;

                aplicarCores();
                atualizarResumo();

                return;
            }

            if (fioEscolhido === "maxcolor") {

                if (controles) controles.hidden = false;
                if (botaoUmaCor) botaoUmaCor.hidden = false;

                aplicarCores();
                atualizarResumo();
                atualizarSelecaoPaletas();

            }

        });

    });


    // =====================================
    // 12. KIT INTEIRO DE UMA COR
    // =====================================

    if (botaoUmaCor) {

        botaoUmaCor.addEventListener("click", function () {

            if (fioEscolhido !== "maxcolor") return;

            modoUmaCor = !modoUmaCor;

            if (modoUmaCor) {

                coresEscolhidas.faixas = coresEscolhidas.centro;
                coresEscolhidas.corpo = coresEscolhidas.centro;

            }

            this.textContent = modoUmaCor
                ? "✧ VOLTAR ÀS TRÊS CORES"
                : "✧ KIT INTEIRO DE UMA COR";

            atualizarControlesCores();
            aplicarCores();
            atualizarResumo();
            atualizarSelecaoPaletas();

        });

    }


    // =====================================
    // 13. ADICIONAR AO CARRINHO
    // =====================================

    if (botaoAdicionar) {

        botaoAdicionar.addEventListener("click", function () {

            if (!fioEscolhido) {

                if (mensagem) {
                    mensagem.textContent =
                        "♡ Escolha primeiro o tipo de fio!";
                }

                return;
            }

            const nomeFio = fioEscolhido === "natural"
                ? "Barroco Natural"
                : "Barroco Maxcolor";

            const corCentro = fioEscolhido === "natural"
                ? "Cor natural do fio"
                : nomeCor(coresEscolhidas.centro);

            const corFaixas = fioEscolhido === "natural"
                ? "Cor natural do fio"
                : modoUmaCor
                    ? corCentro
                    : nomeCor(coresEscolhidas.faixas);

            const corCorpo = fioEscolhido === "natural"
                ? "Cor natural do fio"
                : modoUmaCor
                    ? corCentro
                    : nomeCor(coresEscolhidas.corpo);

            const produto = {

                id: Date.now(),

                produto: "Kit Tapetes Retangulares",

                previewSVG: svg.outerHTML,

                fio: nomeFio,

                modoCores: fioEscolhido === "natural"
                    ? "Cor natural do fio"
                    : modoUmaCor
                        ? "Kit inteiro de uma cor"
                        : "Três cores personalizadas",

                corCentro: corCentro,

                corFaixas: corFaixas,

                corCorpo: corCorpo,

                quantidadePecas: 3,

                pecas: [
                    "01 Passadeira — 120 × 51 cm",
                    "02 Tapetes menores — 71 × 51 cm cada"
                ],

                tamanho: "Kit com três peças",

                peso: "Aproximadamente 1.350 g",

                preco: fioEscolhido === "natural" ? 230 : 270

            };


            // LER CARRINHO

            let carrinho = [];

            try {

                carrinho = JSON.parse(
                    localStorage.getItem("carrinhoDanygurumi")
                ) || [];

                if (!Array.isArray(carrinho)) {
                    carrinho = [];
                }

            } catch (erro) {

                carrinho = [];

            }


            // ADICIONAR PRODUTO

            carrinho.push(produto);

            localStorage.setItem(
                "carrinhoDanygurumi",
                JSON.stringify(carrinho)
            );


            // ATUALIZAR CARRINHO FLUTUANTE

            if (typeof atualizarCarrinhoFlutuante === "function") {
                atualizarCarrinhoFlutuante();
            }


            if (mensagem) {
                mensagem.textContent =
                    "♡ Kit Tapetes Retangulares adicionado ao carrinho!";
            }

            console.log("Kit Retangular adicionado ao carrinho!", produto);

        });

    }


    // =====================================
    // 14. VOLTAR AOS MODELOS
    // =====================================

    const voltarModelos = painel.querySelector(
        ".voltar-lista-modelos-tapete"
    );

    if (voltarModelos) {

        voltarModelos.addEventListener("click", function () {

            painel.hidden = true;

            const selecao = document.querySelector(
                "#selecao-modelos-tapete"
            );

            if (selecao) {

                selecao.hidden = false;

                if (typeof voltarAoTopo === "function") {
                    voltarAoTopo(selecao);
                }

            }

        });

    }


    // =====================================
    // 15. INICIALIZAÇÃO
    // =====================================

    aplicarCores();
    atualizarResumo();
    atualizarSelecaoPaletas();

})();




/* =========================================
    DANYGURUMI — TAPETE MEIA-LUA
    PERSONALIZAÇÃO E CARRINHO
========================================= */

(function () {

    const painelMeiaLua = document.querySelector(
        "#personalizador-meia-lua"
    );

    if (!painelMeiaLua) return;

    // =====================================
    // 1. PALETA DE CORES
    // =====================================

    const coresMeiaLua = [
        { nome: "Rosa", cor: "#DDA0C8" },
        { nome: "Lilás", cor: "#B69AD9" },
        { nome: "Roxo", cor: "#8055B8" },
        { nome: "Azul", cor: "#7997E6" },
        { nome: "Azul escuro", cor: "#206ABC" },
        { nome: "Verde", cor: "#85B88A" },
        { nome: "Verde claro", cor: "#B8D49A" },
        { nome: "Amarelo", cor: "#E8C56B" },
        { nome: "Laranja", cor: "#E99A62" },
        { nome: "Vermelho", cor: "#C95D70" },
        { nome: "Branco", cor: "#F5F0E8" },
        { nome: "Areia", cor: "#D8C2A0" },
        { nome: "Castanho", cor: "#98705A" },
        { nome: "Marrom café", cor: "#4B3028" },
        { nome: "Preto", cor: "#33313A" }
    ];

    const corNaturalMeiaLua = "#E8DCC5";

    
// =====================================
// 2. ELEMENTOS DO SVG
// =====================================

const centroMeiaLua = painelMeiaLua.querySelector(
    "#meia-lua-centro"
);

const faixaMeiaLua = painelMeiaLua.querySelector(
    "#meia-lua-faixa"
);

const externaMeiaLua = painelMeiaLua.querySelector(
    "#meia-lua-externa"
);

const svgMeiaLua = painelMeiaLua.querySelector(
    "#svg-tapete-meia-lua"
);

if (
    !centroMeiaLua ||
    !faixaMeiaLua ||
    !externaMeiaLua ||
    !svgMeiaLua
) {
    console.error(
        "Danygurumi: elementos do SVG do Tapete Meia-Lua não encontrados."
    );
    return;
}


    // =====================================
    // 3. ELEMENTOS DO PERSONALIZADOR
    // =====================================

    const paletaCorpo = painelMeiaLua.querySelector(
        "#cores-corpo-meia-lua"
    );

    const paletaBorda = painelMeiaLua.querySelector(
        "#cores-borda-meia-lua"
    );

    const controlesMeiaLua = painelMeiaLua.querySelector(
        "#controles-meia-lua"
    );

    const botaoUmaCor = painelMeiaLua.querySelector(
        "#meia-lua-uma-cor"
    );

    const resumoMeiaLua = painelMeiaLua.querySelector(
        "#resumo-meia-lua"
    );

    const precoMeiaLua = painelMeiaLua.querySelector(
        "#preco-meia-lua"
    );

    const nomeFioMeiaLua = painelMeiaLua.querySelector(
        "#nome-fio-meia-lua"
    );

    const mensagemMeiaLua = painelMeiaLua.querySelector(
        "#mensagem-carrinho-meia-lua"
    );

    const botaoAdicionar = painelMeiaLua.querySelector(
        "#adicionar-meia-lua"
    );

    const botoesFio = painelMeiaLua.querySelectorAll(
        ".opcao-fio-meia-lua"
    );

    if (
        !paletaCorpo ||
        !paletaBorda ||
        !controlesMeiaLua ||
        !botaoUmaCor ||
        !resumoMeiaLua ||
        !precoMeiaLua ||
        !nomeFioMeiaLua ||
        !mensagemMeiaLua ||
        !botaoAdicionar
    ) {
        console.error(
            "Danygurumi: confira os IDs dos elementos do Tapete Meia-Lua no HTML."
        );
        return;
    }

    // =====================================
    // 4. ESTADO INICIAL
    // =====================================

    let fioEscolhido = null;
    let modoUmaCor = false;

    const coresEscolhidas = {
        corpo: "#D8C2A0",
        borda: "#98705A"
    };

    controlesMeiaLua.hidden = true;
    botaoUmaCor.hidden = true;

   
// =====================================
// 5. FUNÇÕES DE CORES
// =====================================

function nomeCor(cor) {

    const encontrada = coresMeiaLua.find(
        item => item.cor === cor
    );

    return encontrada ? encontrada.nome : "Cor selecionada";
}

function pintarTapete(corpo, faixa) {

    // Centro e faixa externa usam a primeira cor.
    centroMeiaLua.setAttribute("fill", corpo);
    externaMeiaLua.setAttribute("fill", corpo);

    // Faixa curva intermediária usa a segunda cor.
    faixaMeiaLua.setAttribute("fill", faixa);
}

function aplicarCores() {

    if (fioEscolhido === "natural") {

        pintarTapete(
            corNaturalMeiaLua,
            corNaturalMeiaLua
        );

        return;
    }

    if (modoUmaCor) {

        pintarTapete(
            coresEscolhidas.corpo,
            coresEscolhidas.corpo
        );

        return;
    }

    pintarTapete(
        coresEscolhidas.corpo,
        coresEscolhidas.borda
    );
}


    // =====================================
    // 6. ATUALIZAR RESUMO
    // =====================================

    function atualizarResumo() {

        if (fioEscolhido === "natural") {

            resumoMeiaLua.innerHTML = `
                <strong>Seu tapete:</strong>
                <p>Barroco Natural nº 6</p>
                <p>Tapete inteiro na cor natural do fio (cru).</p>
            `;

            return;
        }

        if (modoUmaCor) {

            resumoMeiaLua.innerHTML = `
                <strong>Suas cores escolhidas:</strong>
                <p>Tapete inteiro: ${nomeCor(
                    coresEscolhidas.corpo
                )}</p>
                <p>Uma única cor em toda a peça.</p>
            `;

            return;
        }

        resumoMeiaLua.innerHTML = `
            <strong>Suas cores escolhidas:</strong>

            <p>
                Cor 1 — Corpo: ${nomeCor(
                    coresEscolhidas.corpo
                )}
            </p>

            <p>
                Cor 2 — Borda: ${nomeCor(
                    coresEscolhidas.borda
                )}
            </p>
        `;

    }

    // =====================================
    // 7. ATUALIZAR DESTAQUE DAS PALETAS
    // =====================================

    function atualizarSelecaoPaletas() {

        paletaCorpo.querySelectorAll("button").forEach(botao => {

            botao.classList.toggle(
                "selecionado",
                botao.dataset.cor === coresEscolhidas.corpo
            );

        });

        paletaBorda.querySelectorAll("button").forEach(botao => {

            botao.classList.toggle(
                "selecionado",
                !modoUmaCor &&
                botao.dataset.cor === coresEscolhidas.borda
            );

        });

    }

    // =====================================
    // 8. CRIAR PALETAS
    // =====================================

    function criarPaleta(paleta, grupo) {

        paleta.innerHTML = "";

        coresMeiaLua.forEach(item => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "amostra-cor-tapete";
            botao.dataset.cor = item.cor;
            botao.title = item.nome;
            botao.setAttribute("aria-label", item.nome);
            botao.style.backgroundColor = item.cor;

            botao.addEventListener("click", function () {

                if (fioEscolhido !== "maxcolor") return;

                coresEscolhidas[grupo] = item.cor;

                // No modo de uma cor, as duas partes
                // recebem a mesma cor escolhida.

                if (modoUmaCor) {
                    coresEscolhidas.corpo = item.cor;
                    coresEscolhidas.borda = item.cor;
                }

                aplicarCores();
                atualizarResumo();
                atualizarSelecaoPaletas();

            });

            paleta.appendChild(botao);

        });

    }

    criarPaleta(paletaCorpo, "corpo");
    criarPaleta(paletaBorda, "borda");

    // =====================================
    // 9. ESCOLHA DO FIO
    // =====================================

    botoesFio.forEach(botao => {

        botao.addEventListener("click", function () {

            fioEscolhido = this.dataset.fio;
            modoUmaCor = false;

            botoesFio.forEach(item => {
                item.classList.remove("ativo", "selecionado");
            });

            this.classList.add("ativo", "selecionado");

            const natural = fioEscolhido === "natural";

            const preco = natural ? 110 : 130;

            precoMeiaLua.textContent = preco.toLocaleString(
                "pt-BR",
                {
                    style: "currency",
                    currency: "BRL"
                }
            );

            nomeFioMeiaLua.textContent =
                natural
                    ? "Barroco Natural nº 6"
                    : "Barroco Maxcolor nº 6";

            mensagemMeiaLua.textContent = "";

            if (natural) {

                controlesMeiaLua.hidden = true;
                botaoUmaCor.hidden = true;

                aplicarCores();
                atualizarResumo();

            } else {

                controlesMeiaLua.hidden = false;
                botaoUmaCor.hidden = false;

                botaoUmaCor.textContent =
                    "✧ TAPETE INTEIRO DE UMA COR";

                paletaBorda.closest(
                    ".controle-cor-tapete"
                ).hidden = false;

                aplicarCores();
                atualizarResumo();
                atualizarSelecaoPaletas();

            }

        });

    });

    // =====================================
    // 10. UMA COR OU DUAS CORES
    // =====================================

    botaoUmaCor.addEventListener("click", function () {

        if (fioEscolhido !== "maxcolor") return;

        modoUmaCor = !modoUmaCor;

        const controleBorda = paletaBorda.closest(
            ".controle-cor-tapete"
        );

        if (modoUmaCor) {

            coresEscolhidas.borda = coresEscolhidas.corpo;

            controleBorda.hidden = true;

            this.textContent =
                "✧ VOLTAR À ESCOLHA DE DUAS CORES";

        } else {

            controleBorda.hidden = false;

            this.textContent =
                "✧ TAPETE INTEIRO DE UMA COR";

        }

        aplicarCores();
        atualizarResumo();
        atualizarSelecaoPaletas();

    });

    // =====================================
    // 11. ADICIONAR AO CARRINHO
    // =====================================

    botaoAdicionar.addEventListener("click", function () {

        if (!fioEscolhido) {

            mensagemMeiaLua.textContent =
                "♡ Escolha primeiro o tipo de fio!";

            return;
        }

        const natural = fioEscolhido === "natural";

        const nomeFio = natural
            ? "Barroco Natural nº 6"
            : "Barroco Maxcolor nº 6";

        const preco = natural ? 110 : 130;

        const corCorpo = natural
            ? "Natural (Cru)"
            : nomeCor(coresEscolhidas.corpo);

        const corBorda = natural
            ? "Natural (Cru)"
            : modoUmaCor
                ? corCorpo
                : nomeCor(coresEscolhidas.borda);

        const produtoMeiaLua = {

            id: Date.now(),

            produto: "Tapete Meia-Lua",

            previewSVG: svgMeiaLua.outerHTML,

            fio: nomeFio,

            modoCores: natural
                ? "Todo na cor natural"
                : modoUmaCor
                    ? "Tapete inteiro de uma cor"
                    : "Duas cores",

            corCorpo: corCorpo,

            corBorda: corBorda,

            tamanho: "93 cm de comprimento × 50 cm de largura",

            peso: "399 g aproximadamente",

            preco: preco

        };

        let carrinho = [];

        try {

            carrinho = JSON.parse(
                localStorage.getItem("carrinhoDanygurumi")
            ) || [];

            if (!Array.isArray(carrinho)) {
                carrinho = [];
            }

        } catch (erro) {

            carrinho = [];

        }

        carrinho.push(produtoMeiaLua);

        localStorage.setItem(
            "carrinhoDanygurumi",
            JSON.stringify(carrinho)
        );

        if (typeof atualizarCarrinhoFlutuante === "function") {
            atualizarCarrinhoFlutuante();
        }

        mensagemMeiaLua.textContent =
            "♡ Tapete Meia-Lua adicionado ao carrinho!";

    });

    // =====================================
    // 12. VOLTAR AOS MODELOS
    // =====================================

    const botaoVoltar = painelMeiaLua.querySelector(
        ".voltar-lista-modelos-tapete"
    );

    if (botaoVoltar) {

        botaoVoltar.addEventListener("click", function () {

            painelMeiaLua.hidden = true;

            const selecaoModelos = document.querySelector(
                "#selecao-modelos-tapete"
            );

            if (selecaoModelos) {

                selecaoModelos.hidden = false;

                if (typeof voltarAoTopo === "function") {
                    voltarAoTopo(selecaoModelos);
                } else {
                    selecaoModelos.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

            }

        });

    }

    // =====================================
    // 13. INICIALIZAÇÃO
    // =====================================

    aplicarCores();
    atualizarResumo();
    atualizarSelecaoPaletas();

})();
