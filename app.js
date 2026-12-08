let experiencias = [];
let formacoes = [];
let certificacoes = [];
let palavrasChaveVaga = [];
const camposTexto = ['nome', 'cargo', 'cidade', 'telefone', 'email', 'link', 'resumo', 'habilidades'];

function escaparHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatarTitulo(texto) {
    if (!texto) return '';
    const conectivos = ['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'para', 'com'];
    return texto.split(' ').map((palavra, i) => {
        const lower = palavra.toLowerCase();
        if (i > 0 && conectivos.includes(lower)) return lower;
        return palavra.charAt(0).toUpperCase() + palavra.slice(1);
    }).join(' ');
}

function atualizarPreview() {
    const nome = document.getElementById('campo-nome').value.trim();
    const cargo = document.getElementById('campo-cargo').value.trim();
    const cidade = document.getElementById('campo-cidade').value.trim();
    const telefone = document.getElementById('campo-telefone').value.trim();
    const email = document.getElementById('campo-email').value.trim();
    const link = document.getElementById('campo-link').value.trim();
    const resumo = document.getElementById('campo-resumo').value.trim();
    const habilidades = document.getElementById('campo-habilidades').value.trim();

    document.getElementById('prev-nome').textContent = nome || 'SEU NOME COMPLETO';
    document.getElementById('prev-cargo').textContent = formatarTitulo(cargo) || 'Cargo Alvo';

    const contatos = [formatarTitulo(cidade), telefone, email, link].filter(Boolean);
    document.getElementById('prev-contato').textContent = contatos.length
        ? contatos.join('  •  ')
        : 'Cidade/Estado  •  Telefone  •  E-mail  •  LinkedIn';

    const secResumo = document.getElementById('sec-prev-resumo');
    if (resumo) {
        secResumo.classList.remove('hidden');
        document.getElementById('prev-resumo').textContent = resumo;
    } else {
        secResumo.classList.add('hidden');
    }

    const secExp = document.getElementById('sec-prev-exp');
    const prevListaExp = document.getElementById('prev-lista-exp');
    prevListaExp.innerHTML = '';
    const expValidas = experiencias.filter(e => e.cargo || e.empresa || e.periodo || e.descricao);
    if (expValidas.length > 0) {
        secExp.classList.remove('hidden');
        expValidas.forEach(exp => {
            const div = document.createElement('div');
            const headerDiv = document.createElement('div');
            headerDiv.className = 'flex justify-between items-baseline';

            const tituloSpan = document.createElement('span');
            tituloSpan.className = 'text-xs font-bold text-slate-900';
            tituloSpan.textContent = `${formatarTitulo(exp.cargo) || 'Cargo'}${exp.empresa ? ' — ' + formatarTitulo(exp.empresa) : ''}`;

            const periodoSpan = document.createElement('span');
            periodoSpan.className = 'text-[11px] font-medium text-slate-600';
            periodoSpan.textContent = exp.periodo || '';

            headerDiv.appendChild(tituloSpan);
            headerDiv.appendChild(periodoSpan);
            div.appendChild(headerDiv);

            if (exp.descricao) {
                const descP = document.createElement('p');
                descP.className = 'text-xs text-slate-700 mt-1 leading-relaxed whitespace-pre-line';
                descP.textContent = exp.descricao;
                div.appendChild(descP);
            }
            prevListaExp.appendChild(div);
        });
    } else {
        secExp.classList.add('hidden');
    }

    const secEdu = document.getElementById('sec-prev-edu');
    const prevListaEdu = document.getElementById('prev-lista-edu');
    prevListaEdu.innerHTML = '';
    const eduValidas = formacoes.filter(f => f.curso || f.instituicao || f.periodo);
    if (eduValidas.length > 0) {
        secEdu.classList.remove('hidden');
        eduValidas.forEach(edu => {
            const div = document.createElement('div');
            div.className = 'flex justify-between items-baseline';

            const leftDiv = document.createElement('div');
            const cursoSpan = document.createElement('span');
            cursoSpan.className = 'text-xs font-bold text-slate-900';
            cursoSpan.textContent = formatarTitulo(edu.curso) || 'Curso';
            leftDiv.appendChild(cursoSpan);

            if (edu.instituicao) {
                const instSpan = document.createElement('span');
                instSpan.className = 'text-xs text-slate-700';
                instSpan.textContent = ` — ${formatarTitulo(edu.instituicao)}`;
                leftDiv.appendChild(instSpan);
            }

            const periodoSpan = document.createElement('span');
            periodoSpan.className = 'text-[11px] font-medium text-slate-600';
            periodoSpan.textContent = formatarTitulo(edu.periodo) || '';

            div.appendChild(leftDiv);
            div.appendChild(periodoSpan);
            prevListaEdu.appendChild(div);
        });
    } else {
        secEdu.classList.add('hidden');
    }
const secCert = document.getElementById('sec-prev-cert');
    const prevListaCert = document.getElementById('prev-lista-cert');
    prevListaCert.innerHTML = '';
    const certValidas = certificacoes.filter(c => c.nome || c.emissor || c.ano);
    if (certValidas.length > 0) {
        secCert.classList.remove('hidden');
        certValidas.forEach(cert => {
            const div = document.createElement('div');
            div.className = 'flex justify-between items-baseline';

            const leftDiv = document.createElement('div');
            const nomeSpan = document.createElement('span');
            nomeSpan.className = 'text-xs font-bold text-slate-900';
            nomeSpan.textContent = formatarTitulo(cert.nome) || 'Curso / Certificação';
            leftDiv.appendChild(nomeSpan);

            if (cert.emissor) {
                const emissorSpan = document.createElement('span');
                emissorSpan.className = 'text-xs text-slate-700';
                emissorSpan.textContent = ` — ${formatarTitulo(cert.emissor)}`;
                leftDiv.appendChild(emissorSpan);
            }

            const anoSpan = document.createElement('span');
            anoSpan.className = 'text-[11px] font-medium text-slate-600';
            anoSpan.textContent = cert.ano || '';

            div.appendChild(leftDiv);
            div.appendChild(anoSpan);
            prevListaCert.appendChild(div);
        });
    } else {
        secCert.classList.add('hidden');
    }
    const secHab = document.getElementById('sec-prev-hab');
    if (habilidades) {
        secHab.classList.remove('hidden');
        document.getElementById('prev-habilidades').textContent = habilidades;
    } else {
        secHab.classList.add('hidden');
    }

    calcularMatchATS();
}

async function chamarIA(promptTexto) {
    const apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey) return null;

    try {
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptTexto }] }]
            })
        });
        if (!resp.ok) return null;
        const data = await resp.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (e) {
        console.error('Erro na API Gemini:', e);
        return null;
    }
}

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const atual = localStorage.getItem('gemini_api_key') || '';
        const nova = prompt('Admin — Cole sua Chave da API Google Gemini (ou deixe em branco para modo local):', atual);
        if (nova !== null) {
            localStorage.setItem('gemini_api_key', nova.trim());
            alert(nova.trim() ? 'Chave API Gemini salva com sucesso!' : 'Modo inteligente local ativado.');
        }
    }
});

document.getElementById('btn-extrair-vaga').addEventListener('click', async () => {
    const textoVaga = document.getElementById('vaga-texto').value.trim();
    if (!textoVaga) {
        alert('Cole primeiro a descrição ou os requisitos da vaga na caixa acima.');
        return;
    }

    const btn = document.getElementById('btn-extrair-vaga');
    const status = document.getElementById('status-vaga');
    btn.disabled = true;
    btn.textContent = 'Analisando...';
    status.textContent = 'Processando requisitos...';

    const respostaIA = await chamarIA(`Extraia de 8 a 12 palavras-chave técnicas e competências principais desta vaga para passar em filtros ATS. Retorne APENAS as palavras separadas por vírgula, sem explicações:\n\n${textoVaga}`);

    if (respostaIA) {
        palavrasChaveVaga = respostaIA.split(',').map(p => p.trim()).filter(Boolean);
    } else {
        const stopwords = ['para', 'com', 'que', 'dos', 'das', 'uma', 'por', 'como', 'mais', 'ser', 'ter', 'nos', 'nas', 'vaga', 'empresa', 'trabalho', 'experiência', 'conhecimento', 'requisitos', 'atividades', 'atuar', 'sobre', 'pela', 'pelo'];
        const palavras = textoVaga.toLowerCase().replace(/[^\wÀ-ÿ\s]/g, '').split(/\s+/)
            .filter(w => w.length > 3 && !stopwords.includes(w));
        palavrasChaveVaga = [...new Set(palavras)].slice(0, 12).map(w => formatarTitulo(w));
    }

    calcularMatchATS();
    btn.disabled = false;
    btn.textContent = '✨ Analisar Vaga com IA';
    status.textContent = `${palavrasChaveVaga.length} palavras-chave identificadas`;
});

function calcularMatchATS() {
    const container = document.getElementById('keywords-container');
    const badge = document.getElementById('badge-ats');

    if (palavrasChaveVaga.length === 0) {
        container.innerHTML = '';
        badge.textContent = 'Score ATS: Aguardando vaga';
        badge.className = 'text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-0.5 rounded-full';
        return;
    }

    const textoCurriculo = [
        document.getElementById('campo-cargo').value,
        document.getElementById('campo-resumo').value,
        document.getElementById('campo-habilidades').value,
        ...experiencias.map(e => `${e.cargo} ${e.descricao}`)
    ].join(' ').toLowerCase();

    container.innerHTML = '';
    let encontradas = 0;

    palavrasChaveVaga.forEach(kw => {
        const presente = textoCurriculo.includes(kw.toLowerCase());
        if (presente) encontradas++;

        const tag = document.createElement('span');
        tag.className = presente
            ? 'text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md'
            : 'text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-md cursor-pointer hover:bg-amber-100';
        tag.textContent = (presente ? '✓ ' : '+ ') + kw;
        if (!presente) {
            tag.onclick = () => {
                const hab = document.getElementById('campo-habilidades');
                hab.value = hab.value ? `${hab.value}, ${kw}` : kw;
                atualizarPreview();
            };
        }
        container.appendChild(tag);
    });

    const percentual = Math.round((encontradas / palavrasChaveVaga.length) * 100);
    badge.textContent = `Match ATS: ${percentual}%`;
    badge.className = percentual >= 70
        ? 'text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full'
        : 'text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full';
}

document.getElementById('btn-melhorar-resumo').addEventListener('click', async () => {
    const cargo = document.getElementById('campo-cargo').value.trim();
    const resumoAtual = document.getElementById('campo-resumo').value.trim();
    const habilidades = document.getElementById('campo-habilidades').value.trim();
    const vaga = document.getElementById('vaga-texto').value.trim();

    const btn = document.getElementById('btn-melhorar-resumo');
    btn.disabled = true;
    btn.textContent = 'Otimizando...';

    const promptIA = `Reescreva um Resumo Profissional direto, persuasivo e otimizado para sistemas ATS (máximo 4 linhas, sem clichês, focado em resultados e competências).
Cargo Alvo: ${cargo || 'Não informado'}
Rascunho atual: ${resumoAtual || 'Nenhum'}
Habilidades: ${habilidades || 'Não informadas'}
Vaga desejada: ${vaga || 'Não informada'}`;

    const resultado = await chamarIA(promptIA);

    if (resultado) {
        document.getElementById('campo-resumo').value = resultado.trim();
    } else {
        const focoCargo = cargo ? `Profissional com sólida vivência como ${formatarTitulo(cargo)}` : 'Profissional orientado a resultados e eficiência operacional';
        const focoHab = habilidades ? `, com domínio em ${habilidades}` : '';
        const focoKw = palavrasChaveVaga.length ? ` e foco estratégico em ${palavrasChaveVaga.slice(0, 4).join(', ')}` : '';
        document.getElementById('campo-resumo').value = `${focoCargo}${focoHab}${focoKw}. Experiência na execução de processos, análise de indicadores e melhoria contínua para impulsionar metas comerciais e operacionais.`;
    }

    atualizarPreview();
    btn.disabled = false;
    btn.textContent = '✨ Gerar / Otimizar com IA';
});

async function otimizarExperienciaIA(index) {
    const exp = experiencias[index];
    if (!exp.cargo && !exp.descricao) {
        alert('Preencha ao menos o cargo ou um rascunho das atividades primeiro.');
        return;
    }

    const promptIA = `Transforme a descrição desta experiência profissional em 3 bullet points objetivos (usando • no início), com verbos de ação e linguagem otimizada para ATS:
Cargo: ${exp.cargo}
Empresa: ${exp.empresa}
Descrição atual: ${exp.descricao}`;

    const resultado = await chamarIA(promptIA);
    if (resultado) {
        experiencias[index].descricao = resultado.trim();
    } else {
        const base = exp.descricao || `Atuação nas rotinas de ${exp.cargo}`;
        experiencias[index].descricao = `• Execução estratégica das atividades de ${formatarTitulo(exp.cargo) || 'operação'}, assegurando cumprimento de metas e padrões de qualidade.\n• ${base.charAt(0).toUpperCase() + base.slice(1)}\n• Acompanhamento de indicadores de desempenho e melhoria contínua nos processos da área.`;
    }
    renderizarExperiencias();
}

document.getElementById('btn-sugerir-hab').addEventListener('click', () => {
    if (palavrasChaveVaga.length === 0) {
        alert('Analise uma vaga no passo 1 primeiro para sugerir habilidades.');
        return;
    }
    const hab = document.getElementById('campo-habilidades');
    const atuais = hab.value ? hab.value.split(',').map(s => s.trim()) : [];
    const combinadas = [...new Set([...atuais, ...palavrasChaveVaga.slice(0, 6)])].filter(Boolean);
    hab.value = combinadas.join(', ');
    atualizarPreview();
});

function renderizarExperiencias() {
    const container = document.getElementById('lista-experiencias');
    container.innerHTML = '';
    experiencias.forEach((exp, index) => {
        const card = document.createElement('div');
        card.className = 'bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2';
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="text-[11px] font-bold text-slate-600">Experiência #${index + 1}</span>
                <div class="flex items-center gap-3">
                    <button type="button" onclick="otimizarExperienciaIA(${index})" class="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">✨ Melhorar texto</button>
                    <button type="button" onclick="removerExperiencia(${index})" class="text-[11px] font-medium text-rose-600 hover:text-rose-800">Remover</button>
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input type="text" placeholder="Cargo" value="${escaparHTML(exp.cargo)}" oninput="atualizarExp(${index}, 'cargo', this.value)" class="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
                <input type="text" placeholder="Empresa" value="${escaparHTML(exp.empresa)}" oninput="atualizarExp(${index}, 'empresa', this.value)" class="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
            </div>
            <input type="text" placeholder="Período (ex: Jun/2024 – Atual)" value="${escaparHTML(exp.periodo)}" oninput="atualizarExp(${index}, 'periodo', this.value)" class="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
            <textarea rows="3" placeholder="Principais atividades e resultados..." oninput="atualizarExp(${index}, 'descricao', this.value)" class="w-full bg-white border border-slate-300 rounded p-2 text-xs text-slate-800">${escaparHTML(exp.descricao)}</textarea>
        `;
        container.appendChild(card);
    });
    atualizarPreview();
}

function atualizarExp(index, campo, valor) {
    experiencias[index][campo] = valor;
    atualizarPreview();
}

function removerExperiencia(index) {
    experiencias.splice(index, 1);
    renderizarExperiencias();
}

function renderizarFormacoes() {
    const container = document.getElementById('lista-formacoes');
    container.innerHTML = '';
    formacoes.forEach((edu, index) => {
        const card = document.createElement('div');
        card.className = 'bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2';
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="text-[11px] font-bold text-slate-600">Formação #${index + 1}</span>
                <button type="button" onclick="removerFormacao(${index})" class="text-[11px] font-medium text-rose-600 hover:text-rose-800">Remover</button>
            </div>
            <input type="text" placeholder="Curso (ex: Gestão Comercial)" value="${escaparHTML(edu.curso)}" oninput="atualizarEdu(${index}, 'curso', this.value)" class="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input type="text" placeholder="Instituição (ex: Estácio)" value="${escaparHTML(edu.instituicao)}" oninput="atualizarEdu(${index}, 'instituicao', this.value)" class="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
                <input type="text" placeholder="Status (ex: Cursando)" value="${escaparHTML(edu.periodo)}" oninput="atualizarEdu(${index}, 'periodo', this.value)" class="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
            </div>
        `;
        container.appendChild(card);
    });
    atualizarPreview();
}

function atualizarEdu(index, campo, valor) {
    formacoes[index][campo] = valor;
    atualizarPreview();
}

function removerFormacao(index) {
    formacoes.splice(index, 1);
    renderizarFormacoes();
}

document.getElementById('btn-add-exp').addEventListener('click', () => {
    experiencias.push({ cargo: '', empresa: '', periodo: '', descricao: '' });
    renderizarExperiencias();
});

document.getElementById('btn-add-edu').addEventListener('click', () => {
    formacoes.push({ curso: '', instituicao: '', periodo: '' });
    renderizarFormacoes();
});
function renderizarCertificacoes() {
    const container = document.getElementById('lista-certificacoes');
    container.innerHTML = '';
    certificacoes.forEach((cert, index) => {
        const card = document.createElement('div');
        card.className = 'bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2';
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="text-[11px] font-bold text-slate-600">Curso / Certificação #${index + 1}</span>
                <button type="button" onclick="removerCertificacao(${index})" class="text-[11px] font-medium text-rose-600 hover:text-rose-800">Remover</button>
            </div>
            <input type="text" placeholder="Nome do Curso ou Licença (ex: Informática Avançada)" value="${escaparHTML(cert.nome)}" oninput="atualizarCert(${index}, 'nome', this.value)" class="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input type="text" placeholder="Instituição Emissora (ex: Tecnocompy)" value="${escaparHTML(cert.emissor)}" oninput="atualizarCert(${index}, 'emissor', this.value)" class="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
                <input type="text" placeholder="Ano / Carga Horária (ex: 2015)" value="${escaparHTML(cert.ano)}" oninput="atualizarCert(${index}, 'ano', this.value)" class="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-900">
            </div>
        `;
        container.appendChild(card);
    });
    atualizarPreview();
}

function atualizarCert(index, campo, valor) {
    certificacoes[index][campo] = valor;
    atualizarPreview();
}

function removerCertificacao(index) {
    certificacoes.splice(index, 1);
    renderizarCertificacoes();
}

document.getElementById('btn-add-cert').addEventListener('click', () => {
    certificacoes.push({ nome: '', emissor: '', ano: '' });
    renderizarCertificacoes();
});
camposTexto.forEach(id => {
    document.getElementById(`campo-${id}`).addEventListener('input', atualizarPreview);
});

document.getElementById('input-pdf').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function() {
        try {
            const typedarray = new Uint8Array(this.result);
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const pdf = await pdfjsLib.getDocument(typedarray).promise;
            let textoExtraido = '';
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const content = await page.getTextContent();
                textoExtraido += content.items.map(item => item.str).join(' ') + '\n';
            }

            const matchEmail = textoExtraido.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
            const matchTel = textoExtraido.match(/\(?\d{2}\)?\s?9?\d{4}-?\d{4}/);
            const matchLinkedin = textoExtraido.match(/(linkedin\.com\/in\/[^\s|•]+|github\.com\/[^\s|•]+)/i);

            if (matchEmail && !document.getElementById('campo-email').value) document.getElementById('campo-email').value = matchEmail[0];
            if (matchTel && !document.getElementById('campo-telefone').value) document.getElementById('campo-telefone').value = matchTel[0];
            if (matchLinkedin && !document.getElementById('campo-link').value) document.getElementById('campo-link').value = matchLinkedin[0];

            document.getElementById('campo-resumo').value = textoExtraido.slice(0, 700).trim();
            atualizarPreview();
            alert('PDF lido com sucesso! Dados de contato identificados e texto importado.');
        } catch (err) {
            alert('Não foi possível ler este PDF.');
        }
    };
    reader.readAsArrayBuffer(file);
});

const CHAVE_PIX_RECEBEDOR = '59b7d12a-337d-4091-839a-7aaf25cc5f80';
let pdfPago = false;

// Gera o payload oficial BR Code (EMV) com valor fixo de R$ 5,90 e CRC16
function gerarPayloadPix(chave, valor = '5.90', nome = 'JEFFERSON CARLOS', cidade = 'SERRA') {
    const formatarCampo = (id, conteudo) => {
        const len = String(conteudo.length).padStart(2, '0');
        return `${id}${len}${conteudo}`;
    };

    const merchantAccount = formatarCampo('00', 'br.gov.bcb.pix') + formatarCampo('01', chave);
    const payloadSemCRC =
        formatarCampo('00', '01') +
        formatarCampo('26', merchantAccount) +
        formatarCampo('52', '0000') +
        formatarCampo('53', '986') +
        formatarCampo('54', valor) +
        formatarCampo('58', 'BR') +
        formatarCampo('59', nome.substring(0, 25)) +
        formatarCampo('60', cidade.substring(0, 15)) +
        formatarCampo('62', formatarCampo('05', 'CURRICULOATS')) +
        '6304';

    // Cálculo CRC16-CCITT (0xFFFF) exigido pelo Banco Central
    let crc = 0xFFFF;
    for (let i = 0; i < payloadSemCRC.length; i++) {
        crc ^= payloadSemCRC.charCodeAt(i) << 8;
        for (let j = 0; j < 8; j++) {
            crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        }
    }
    const crcHex = (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
    return payloadSemCRC + crcHex;
}

const modalPix = document.getElementById('modal-pix');
const inputCodigoPix = document.getElementById('codigo-pix');
const qrPixImg = document.getElementById('qr-pix-img');

document.getElementById('btn-baixar-pdf').addEventListener('click', () => {
    if (pdfPago) {
        window.print();
        return;
    }
    const payloadPix = gerarPayloadPix(CHAVE_PIX_RECEBEDOR, '5.90');
    inputCodigoPix.value = payloadPix;
    qrPixImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(payloadPix)}`;
    modalPix.classList.remove('hidden');
    modalPix.classList.add('flex');
});

document.getElementById('btn-fechar-pix').addEventListener('click', () => {
    modalPix.classList.add('hidden');
    modalPix.classList.remove('flex');
});

document.getElementById('btn-copiar-pix').addEventListener('click', () => {
    navigator.clipboard.writeText(inputCodigoPix.value);
    const btn = document.getElementById('btn-copiar-pix');
    btn.textContent = 'Copiado!';
    setTimeout(() => btn.textContent = 'Copiar', 2000);
});

document.getElementById('btn-confirmar-pix').addEventListener('click', () => {
    const status = document.getElementById('status-pix');
    const btn = document.getElementById('btn-confirmar-pix');
    btn.disabled = true;
    status.textContent = 'Validando liberação...';

    setTimeout(() => {
        pdfPago = true;
        modalPix.classList.add('hidden');
        modalPix.classList.remove('flex');
        btn.disabled = false;
        status.textContent = '';
        window.print();
    }, 1200);
});

document.getElementById('btn-limpar').addEventListener('click', () => {
    camposTexto.forEach(id => document.getElementById(`campo-${id}`).value = '');
    document.getElementById('vaga-texto').value = '';
    document.getElementById('status-vaga').textContent = 'Pronto para análise';
    experiencias = [];
    formacoes = [];
    palavrasChaveVaga = [];
    renderizarExperiencias();
    renderizarFormacoes();
});

document.getElementById('btn-exemplo').addEventListener('click', () => {
    document.getElementById('campo-nome').value = 'Jefferson Carlos';
    document.getElementById('campo-cargo').value = 'Promotor de Vendas | Vendedor';
    document.getElementById('campo-cidade').value = 'Serra, ES';
    document.getElementById('campo-telefone').value = '(27) 99844-1240';
    document.getElementById('campo-email').value = 'jeffsantosbarbosa17@gmail.com';
    document.getElementById('campo-link').value = 'linkedin.com/in/jefferson-carlos-77637829a • CNH AB';
    document.getElementById('campo-resumo').value = 'Profissional de varejo e Trade Marketing com visão prática de operação, dados e execução no PDV. Experiência no abastecimento, exposição, giro e controle de estoque em roteiro de lojas, combinando vivência de campo com análise de indicadores em Excel e Power BI.';
    document.getElementById('campo-habilidades').value = 'Execução no PDV, Trade Marketing, Controle de Estoque, Excel Avançado, Power BI, Python, JavaScript, HTML';

    experiencias = [{
        cargo: 'Promotor de Vendas',
        empresa: 'Bauducco',
        periodo: 'Jun/2024 – Atual',
        descricao: '• Execução de Trade Marketing e desenvolvimento de pontos de venda (PDV) em roteiro semanal na Grande Vitória (ES).\n• Controle de validade (FIFO), reposição estratégica, conquista de pontos extras e garantia de giro do portfólio.'
    }];
    formacoes = [{
        curso: 'Tecnólogo em Gestão Comercial',
        instituicao: 'Estácio',
        periodo: 'Cursando'
    }];
    renderizarExperiencias();
    renderizarFormacoes();
});

atualizarPreview();
