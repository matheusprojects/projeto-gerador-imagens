// Gerador de Imagens com IA — comportamento das páginas.
// Cada função só age se os elementos da página existirem.

const CHAVE_GALERIA = 'gerador-imagens:galeria';
const LIMITE_GALERIA = 12;

// ----- Armazenamento local (pode falhar em modo privado) -----

function lerGaleria() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_GALERIA)) || [];
    } catch {
        return [];
    }
}

function salvarGaleria(itens) {
    try {
        localStorage.setItem(CHAVE_GALERIA, JSON.stringify(itens.slice(0, LIMITE_GALERIA)));
        return true;
    } catch {
        return false;
    }
}

// Transforma a descrição em uma "semente" estável: o mesmo texto gera a mesma imagem.
function criarSemente(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 60) || 'imagem';
}

// ----- Página Gerar -----

function iniciarGerar() {
    const form = document.getElementById('form-gerar');
    if (!form) return;

    const imagem = document.getElementById('imagem-gerada');
    const status = document.getElementById('status');
    const botaoGerar = document.getElementById('botao-gerar');
    const botaoSalvar = document.getElementById('botao-salvar');
    let atual = null;

    form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const descricao = form.descricao.value.trim();
        const estilo = form.estilo.value;
        if (!descricao) return;

        const url = `https://picsum.photos/seed/${criarSemente(`${estilo}-${descricao}`)}/600/400`;
        atual = { descricao, estilo, url };

        botaoGerar.disabled = true;
        botaoSalvar.disabled = true;
        status.textContent = 'Gerando sua imagem...';

        imagem.onload = () => {
            botaoGerar.disabled = false;
            botaoSalvar.disabled = false;
            status.textContent = `Pronto: "${descricao}" (${form.estilo.selectedOptions[0].text}).`;
        };
        imagem.onerror = () => {
            botaoGerar.disabled = false;
            status.textContent = 'Não foi possível carregar a imagem. Tente de novo.';
        };
        imagem.alt = descricao;
        imagem.src = url;
    });

    botaoSalvar.addEventListener('click', () => {
        if (!atual) return;
        const itens = lerGaleria().filter((item) => item.url !== atual.url);
        const ok = salvarGaleria([atual, ...itens]);
        botaoSalvar.disabled = true;
        status.textContent = ok
            ? 'Imagem salva na sua galeria.'
            : 'Seu navegador não permitiu salvar a imagem.';
    });
}

// ----- Página Galeria -----

function iniciarGaleria() {
    const lista = document.getElementById('galeria-salvas');
    if (!lista) return;

    const itens = lerGaleria();
    document.getElementById('aviso-vazio').hidden = itens.length > 0;

    for (const item of itens) {
        const li = document.createElement('li');
        const figura = document.createElement('figure');
        const img = document.createElement('img');
        const legenda = document.createElement('figcaption');

        figura.className = 'card';
        img.src = item.url;
        img.alt = item.descricao;
        img.width = 600;
        img.height = 400;
        img.loading = 'lazy';
        legenda.textContent = `${item.descricao} · ${item.estilo}`;

        figura.append(img, legenda);
        li.append(figura);
        lista.append(li);
    }
}

// ----- Página Contato -----

function iniciarContato() {
    const form = document.getElementById('form-contato');
    if (!form) return;

    // Sem servidor: monta um e-mail pronto no programa de e-mail do visitante.
    form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const assunto = `[Gerador de Imagens] ${form.assunto.value}`;
        const corpo = `${form.mensagem.value}\n\n${form.nome.value}`;
        window.location.href =
            `mailto:${form.dataset.email}` +
            `?subject=${encodeURIComponent(assunto)}` +
            `&body=${encodeURIComponent(corpo)}`;
    });
}

iniciarGerar();
iniciarGaleria();
iniciarContato();
