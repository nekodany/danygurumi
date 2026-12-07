
/* =========================================
    DANYGURUMI — ENVIAR ENCOMENDA
========================================= */

// INSTAGRAM DANYGURUMI
const INSTAGRAM_DANYGURUMI =
    "https://ig.me/m/danygurumi.atelie";

// ELEMENTOS
const formularioEncomenda = document.querySelector(
    "#form-encomenda"
);

const campoImagem = document.querySelector(
    "#imagem-referencia"
);

const nomeImagem = document.querySelector(
    "#nome-imagem-encomenda"
);

const previaImagem = document.querySelector(
    "#previa-imagem-encomenda"
);

const imagemPreview = document.querySelector(
    "#imagem-encomenda-preview"
);

const removerImagem = document.querySelector(
    "#remover-imagem-encomenda"
);

const mensagemEncomenda = document.querySelector(
    "#mensagem-encomenda"
);

let imagemSelecionada = null;
let enderecoImagemTemporario = null;


// MOSTRAR PRÉVIA DA IMAGEM
if (campoImagem) {

    campoImagem.addEventListener("change", function () {

        const arquivo = this.files[0];

        if (!arquivo) return;

        if (!arquivo.type.startsWith("image/")) {
            mensagemEncomenda.textContent =
                "Por favor, selecione uma imagem válida.";

            this.value = "";
            return;
        }

        // Limite de 10 MB
        if (arquivo.size > 10 * 1024 * 1024) {
            mensagemEncomenda.textContent =
                "A imagem deve ter no máximo 10 MB.";

            this.value = "";
            return;
        }

        imagemSelecionada = arquivo;

        if (enderecoImagemTemporario) {
            URL.revokeObjectURL(enderecoImagemTemporario);
        }

        enderecoImagemTemporario = URL.createObjectURL(arquivo);

        imagemPreview.src = enderecoImagemTemporario;

        nomeImagem.textContent = arquivo.name;

        previaImagem.hidden = false;

        mensagemEncomenda.textContent = "";
    });
}


// REMOVER IMAGEM
if (removerImagem) {

    removerImagem.addEventListener("click", function () {

        campoImagem.value = "";
        imagemSelecionada = null;

        if (enderecoImagemTemporario) {
            URL.revokeObjectURL(enderecoImagemTemporario);
            enderecoImagemTemporario = null;
        }

        imagemPreview.src = "";
        previaImagem.hidden = true;

        nomeImagem.textContent =
            "Você pode enviar uma foto de referência da peça desejada.";
    });
}



// PREPARAR MENSAGEM E ABRIR INSTAGRAM
if (formularioEncomenda) {

    formularioEncomenda.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        const nome = document.querySelector("#nome-cliente").value.trim();
        const peca = document.querySelector("#nome-peca").value.trim();
        const descricao = document.querySelector("#descricao-peca").value.trim();

        if (!nome || !peca || !descricao) {
            mensagemEncomenda.textContent =
                "♡ Preencha os campos antes de continuar.";
            return;
        }

        const textoMensagem =
`♡ OLÁ, DANYGURUMI! GOSTARIA DE FAZER UMA ENCOMENDA ♡

Nome: ${nome}

O que desejo encomendar:
${peca}

Como imagino minha peça:
${descricao}

${imagemSelecionada
    ? "Tenho uma imagem de referência para enviar junto com a mensagem."
    : "Não tenho uma imagem de referência."}

Aguardo seu retorno! ♡`;

        try {

            // COPIAR TODAS AS INFORMAÇÕES
            await navigator.clipboard.writeText(textoMensagem);

            // ABRIR DIRECT DA DANYGURUMI
            window.open(
                "https://ig.me/m/danygurumi.atelie",
                "_blank"
            );

            mensagemEncomenda.textContent =
                "♡ Sua encomenda foi copiada! Agora é só colar a mensagem no Direct da Danygurumi e enviar. Não esqueça de anexar sua foto, caso tenha selecionado uma!";

        } catch (erro) {

            mensagemEncomenda.textContent =
                "♡ Não conseguimos copiar automaticamente. Verifique as permissões do navegador e tente novamente.";

        }

    });
}
