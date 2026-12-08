<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ATS Resume Builder AI — Gerador de Currículo Inteligente</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
    <script>
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    </script>
    <style>
        @media print {
            body { background: white !important; margin: 0 !important; padding: 0 !important; }
            .no-print { display: none !important; }
            /* Bloqueia impressão se não estiver pago */
            body:not(.pago-liberado) #preview-container { display: none !important; }
            body:not(.pago-liberado)::after {
                content: "Conclua o pagamento via Pix na plataforma para liberar a impressão vetorial do currículo.";
                display: block;
                padding: 40px;
                font-family: Arial, sans-serif;
                font-size: 16pt;
                text-align: center;
            }
            #preview-container { width: 100% !important; max-width: 100% !important; box-shadow: none !important; margin: 0 !important; padding: 0 !important; }
            #resume-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important; width: 100% !important; }
            @page { size: A4; margin: 15mm; }
        }
        .ats-font {
            font-family: Arial, Helvetica, sans-serif;
            color: #111827;
            line-height: 1.45;
        }
        .loader {
            border: 2px solid #f3f3f3;
            border-top: 2px solid #10b981;
            border-radius: 50%;
            width: 14px;
            height: 14px;
            animation: spin 0.8s linear infinite;
            display: inline-block;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    </style>
</head>
<body class="bg-slate-100 text-slate-800 min-h-screen flex flex-col">

    <!-- Barra Superior -->
    <header class="bg-slate-900 text-white px-6 py-4 flex flex-wrap justify-between items-center gap-4 no-print shadow-md">
        <div>
            <h1 class="text-xl font-bold tracking-tight flex items-center gap-2">
                <span class="bg-emerald-500 text-slate-950 text-xs font-extrabold px-2 py-0.5 rounded">ATS-AI</span>
                Currículo Otimizado
            </h1>
            <p class="text-xs text-slate-400">Importação de PDF • Otimização Gemini • Exportação Vetorial</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
            <input type="file" id="upload-pdf" accept=".pdf" class="hidden" onchange="importarPDF(event)">
            <button onclick="document.getElementById('upload-pdf').click()" id="btn-import-pdf" class="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-2 rounded transition flex items-center gap-1.5 cursor-pointer">
                📄 Importar PDF Antigo
            </button>
            <button onclick="carregarExemplo()" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded border border-slate-700 transition">
                Exemplo
            </button>
            <button onclick="limparDados()" class="text-xs bg-slate-800 hover:bg-red-900/50 text-slate-300 px-3 py-2 rounded border border-slate-700 transition">
                Limpar
            </button>
            <button onclick="iniciarCheckoutPix()" id="btn-download-pdf" class="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-2 rounded shadow transition cursor-pointer">
                Baixar PDF (ATS) — R$ 14,90
            </button>
        </div>
    </header>

    <!-- Área Principal (Split Screen) -->
    <main class="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-[1600px] w-full mx-auto">

        <!-- COLUNA ESQUERDA: Editor e Scanner ATS -->
        <section class="lg:col-span-5 space-y-6 no-print overflow-y-auto max-h-[calc(100vh-100px)] pr-2">
            
            <!-- Módulo Scanner de Vaga -->
            <div class="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
                <div class="flex justify-between items-center mb-2">
                    <h2 class="font-bold text-slate-800 text-sm uppercase tracking-wider">1. Scanner de Vaga (Match ATS)</h2>
                    <span id="ats-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">
                        Aguardando vaga...
                    </span>
                </div>
                <p class="text-xs text-slate-500 mb-3">Cole a descrição da vaga. Use a IA para extrair os requisitos técnicos exatos que o robô procura.</p>
                
                <textarea id="job-description" rows="4" oninput="analisarATS()" placeholder="Cole aqui os requisitos e responsabilidades da vaga..." class="w-full text-sm p-3 border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 outline-none"></textarea>
                
                <div class="flex justify-between items-center mt-2">
                    <button onclick="extrairKeywordsIA()" id="btn-ai-keywords" class="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-1.5 rounded flex items-center gap-1.5 transition">
                        ✨ Extrair Palavras-Chave com IA
                    </button>
                    <span id="ai-kw-status" class="text-[11px] text-slate-400">Análise padrão ativa</span>
                </div>

                <div class="w-full bg-slate-200 h-2.5 rounded-full mt-3 overflow-hidden">
                    <div id="ats-progress" class="bg-emerald-500 h-2.5 transition-all duration-300" style="width: 0%"></div>
                </div>

                <div id="missing-keywords-box" class="mt-3 hidden">
                    <p class="text-xs font-semibold text-amber-700 mb-1.5">Termos da vaga ausentes (clique para adicionar):</p>
                    <div id="missing-keywords-list" class="flex flex-wrap gap-1.5"></div>
                </div>
            </div>

            <!-- Dados Pessoais -->
            <div class="bg-white p-5 rounded-lg shadow-sm border border-slate-200 space-y-3">
                <h2 class="font-bold text-slate-800 text-sm uppercase tracking-wider">2. Cabeçalho e Contato</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-medium text-slate-600 mb-1">Nome Completo</label>
                        <input type="text" id="input-nome" oninput="atualizarCurriculo()" placeholder="Ex: Carlos Eduardo Silva" class="w-full text-sm p-2 border border-slate-300 rounded">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-600 mb-1">Cargo Alvo</label>
                        <input type="text" id="input-cargo" oninput="atualizarCurriculo()" placeholder="Ex: Analista Comercial Pleno" class="w-full text-sm p-2 border border-slate-300 rounded">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-600 mb-1">Cidade / Estado</label>
                        <input type="text" id="input-local" oninput="atualizarCurriculo()" placeholder="Ex: Vitória, ES" class="w-full text-sm p-2 border border-slate-300 rounded">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-600 mb-1">Telefone / WhatsApp</label>
                        <input type="text" id="input-telefone" oninput="atualizarCurriculo()" placeholder="Ex: (27) 99999-9999" class="w-full text-sm p-2 border border-slate-300 rounded">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-600 mb-1">E-mail</label>
                        <input type="email" id="input-email" oninput="atualizarCurriculo()" placeholder="Ex: nome@email.com" class="w-full text-sm p-2 border border-slate-300 rounded">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-600 mb-1">LinkedIn / Portfólio</label>
                        <input type="text" id="input-link" oninput="atualizarCurriculo()" placeholder="Ex: linkedin.com/in/seuperfil" class="w-full text-sm p-2 border border-slate-300 rounded">
                    </div>
                </div>
            </div>

            <!-- Resumo Profissional -->
            <div class="bg-white p-5 rounded-lg shadow-sm border border-slate-200 space-y-2">
                <div class="flex justify-between items-center">
                    <h2 class="font-bold text-slate-800 text-sm uppercase tracking-wider">3. Resumo Profissional</h2>
                    <button onclick="gerarResumoIA()" id="btn-ai-resumo" class="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold px-2.5 py-1 rounded transition">
                        ✨ Gerar / Melhorar com IA
                    </button>
                </div>
                <textarea id="input-resumo" rows="4" oninput="atualizarCurriculo()" placeholder="Profissional com X anos de experiência em..." class="w-full text-sm p-2.5 border border-slate-300 rounded"></textarea>
            </div>

            <!-- Experiência Profissional -->
            <div class="bg-white p-5 rounded-lg shadow-sm border border-slate-200 space-y-3">
                <div class="flex justify-between items-center">
                    <h2 class="font-bold text-slate-800 text-sm uppercase tracking-wider">4. Experiência Profissional</h2>
                    <button onclick="adicionarExperiencia()" class="text-xs bg-slate-900 text-white px-2.5 py-1 rounded hover:bg-slate-700">+ Adicionar</button>
                </div>
                <div id="experiencias-form-list" class="space-y-4"></div>
            </div>

            <!-- Formação Acadêmica -->
            <div class="bg-white p-5 rounded-lg shadow-sm border border-slate-200 space-y-3">
                <div class="flex justify-between items-center">
                    <h2 class="font-bold text-slate-800 text-sm uppercase tracking-wider">5. Formação Acadêmica</h2>
                    <button onclick="adicionarFormacao()" class="text-xs bg-slate-900 text-white px-2.5 py-1 rounded hover:bg-slate-700">+ Adicionar</button>
                </div>
                <div id="formacoes-form-list" class="space-y-3"></div>
            </div>

            <!-- Habilidades / Competências -->
            <div class="bg-white p-5 rounded-lg shadow-sm border border-slate-200 space-y-2">
                <h2 class="font-bold text-slate-800 text-sm uppercase tracking-wider">6. Habilidades e Ferramentas</h2>
                <textarea id="input-habilidades" rows="3" oninput="atualizarCurriculo()" placeholder="Ex: Excel Avançado, Power BI, Gestão de Equipes, Negociação B2B..." class="w-full text-sm p-2.5 border border-slate-300 rounded"></textarea>
            </div>

        </section>

        <!-- COLUNA DIREITA: Preview Folha A4 (Padrão ATS) -->
        <section id="preview-container" class="lg:col-span-7 flex justify-center items-start overflow-y-auto max-h-[calc(100vh-100px)]">
            <div id="resume-sheet" class="bg-white w-full max-w-[210mm] min-h-[297mm] p-[18mm] shadow-lg border border-slate-200 ats-font text-[10.5pt]">
                
                <header class="border-b-2 border-slate-800 pb-3 mb-4">
                    <h1 id="prev-nome" class="text-2xl font-bold uppercase tracking-wide text-slate-900">SEU NOME COMPLETO</h1>
                    <p id="prev-cargo" class="text-sm font-semibold text-slate-700 mt-0.5">Cargo Alvo / Especialidade</p>
                    <p id="prev-contato" class="text-xs text-slate-600 mt-1.5">Cidade, Estado • (00) 00000-0000 • email@exemplo.com • linkedin.com/in/perfil</p>
                </header>

                <section id="sec-resumo" class="mb-4 hidden">
                    <h2 class="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-900">Resumo Profissional</h2>
                    <p id="prev-resumo" class="text-justify text-slate-800 whitespace-pre-line"></p>
                </section>

                <section id="sec-experiencia" class="mb-4 hidden">
                    <h2 class="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-900">Experiência Profissional</h2>
                    <div id="prev-experiencias" class="space-y-3"></div>
                </section>

                <section id="sec-formacao" class="mb-4 hidden">
                    <h2 class="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-900">Formação Acadêmica</h2>
                    <div id="prev-formacoes" class="space-y-2"></div>
                </section>

                <section id="sec-habilidades" class="mb-4 hidden">
                    <h2 class="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-900">Habilidades Técnicas e Competências</h2>
                    <p id="prev-habilidades" class="text-slate-800"></p>
                </section>

            </div>
        </section>

    </main>

    <!-- Modal Checkout Pix -->
    <div id="modal-pix" class="fixed inset-0 bg-black/70 hidden items-center justify-center z-50 p-4 no-print">
        <div class="bg-white rounded-xl max-w-sm w-full p-6 shadow-2xl text-center space-y-4">
            <div class="flex justify-between items-center border-b pb-3">
                <h3 class="font-bold text-slate-900">Liberar Download PDF (ATS)</h3>
                <button onclick="fecharModalPix()" class="text-slate-400 hover:text-slate-700 font-bold">✕</button>
            </div>
            
            <p class="text-xs text-slate-600">Escaneie o QR Code abaixo ou copie o código Pix. A liberação do PDF vetorial ocorre automaticamente em segundos.</p>
            
            <div id="pix-loading" class="py-8 text-sm text-slate-500 flex flex-col items-center gap-2">
                <span class="loader"></span>
                <span>Gerando QR Code Pix...</span>
            </div>
            
            <div id="pix-conteudo" class="hidden space-y-3">
                <img id="pix-img" src="" alt="QR Code Pix" class="w-48 h-48 mx-auto border rounded-lg p-1">
                <div class="flex gap-1">
                    <input type="text" id="pix-copia-cola" readonly class="w-full text-xs p-2 border rounded bg-slate-50 text-slate-600">
                    <button onclick="copiarCodigoPix()" class="bg-slate-900 text-white text-xs px-3 py-2 rounded font-semibold hover:bg-slate-700">Copiar</button>
                </div>
                <p class="text-xs font-semibold text-emerald-600 animate-pulse">● Aguardando confirmação do pagamento...</p>
            </div>
        </div>
    </div>

    <script>
        let estado = {
            nome: '', cargo: '', local: '', telefone: '', email: '', link: '',
            resumo: '', habilidades: '',
            experiencias: [],
            formacoes: []
        };

        let aiExtractedKeywords = [];
        let intervaloVerificacao = null;

        const stopwords = new Set([
            'para', 'com', 'que', 'dos', 'das', 'nos', 'nas', 'uma', 'uns', 'umas', 'por', 'mais',
            'como', 'mas', 'foi', 'ao', 'ele', 'ela', 'eles', 'elas', 'entre', 'depois', 'sem',
            'mesmo', 'aos', 'ter', 'seus', 'suas', 'num', 'numa', 'pelos', 'pelas', 'esse', 'essa',
            'isso', 'aquilo', 'estamos', 'buscando', 'vaga', 'empresa', 'trabalho', 'atuar', 'area',
            'sobre', 'ser', 'sao', 'esta', 'tem', 'fazer', 'requisitos', 'desejavel',
            'diferencial', 'atividades', 'responsabilidades', 'beneficios', 'horario', 'salario'
        ]);

        window.onload = () => {
            if (localStorage.getItem('ats_pdf_pago') === 'true') {
                liberarInterfacePaga();
            }
            const salvo = localStorage.getItem('ats_resume_mvp');
            if (salvo) {
                estado = JSON.parse(salvo);
            } else {
                estado.experiencias = [{ cargo: '', empresa: '', periodo: '', descricao: '' }];
                estado.formacoes = [{ curso: '', instituicao: '', periodo: '' }];
            }
            preencherFormularios();
            atualizarCurriculo();
        };

        function liberarInterfacePaga() {
            document.body.classList.add('pago-liberado');
            const btn = document.getElementById('btn-download-pdf');
            if (btn) btn.innerText = 'Baixar PDF (ATS) — Liberado ✓';
        }

        // --- FLUXO DE PAGAMENTO PIX ---
        async function iniciarCheckoutPix() {
            if (localStorage.getItem('ats_pdf_pago') === 'true') {
                window.print();
                return;
            }

            const modal = document.getElementById('modal-pix');
            const loading = document.getElementById('pix-loading');
            const conteudo = document.getElementById('pix-conteudo');

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            loading.classList.remove('hidden');
            conteudo.classList.add('hidden');

            try {
                const res = await fetch('/api/criar-pix', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: estado.email, valor: 14.90 })
                });
                const dados = await res.json();

                if (!res.ok) throw new Error(dados.error || 'Erro ao comunicar com servidor Pix');

                document.getElementById('pix-img').src = `data:image/png;base64,${dados.qr_code_base64}`;
                document.getElementById('pix-copia-cola').value = dados.qr_code;

                loading.classList.add('hidden');
                conteudo.classList.remove('hidden');

                intervaloVerificacao = setInterval(async () => {
                    try {
                        const check = await fetch(`/api/verificar-pix?id=${dados.id}`);
                        const statusData = await check.json();

                        if (statusData.status === 'approved') {
                            clearInterval(intervaloVerificacao);
                            localStorage.setItem('ats_pdf_pago', 'true');
                            liberarInterfacePaga();
                            fecharModalPix();
                            setTimeout(() => window.print(), 400);
                        }
                    } catch (e) {
                        console.error('Erro ao checar status Pix:', e);
                    }
                }, 3000);

            } catch (err) {
                alert('Erro ao iniciar pagamento: ' + err.message);
                fecharModalPix();
            }
        }

        function fecharModalPix() {
            clearInterval(intervaloVerificacao);
            document.getElementById('modal-pix').classList.add('hidden');
            document.getElementById('modal-pix').classList.remove('flex');
        }

        function copiarCodigoPix() {
            const input = document.getElementById('pix-copia-cola');
            input.select();
            navigator.clipboard.writeText(input.value);
            alert('Código Pix Copia e Cola copiado!');
        }

        // --- COMUNICAÇÃO SEGURA COM O BACKEND (/api/gemini) ---
        async function chamarIA(systemPrompt, userPrompt, isJson = false) {
            const response = await fetch('/api/gemini', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ systemPrompt, userPrompt, isJson })
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Erro ao processar requisição na IA.');
            }
            return data.text;
        }

        // --- IMPORTADOR DE CURRÍCULO ANTIGO ---
        async function importarPDF(event) {
            const file = event.target.files[0];
            if (!file) return;

            const btn = document.getElementById('btn-import-pdf');
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<span class="loader"></span> Lendo PDF...';
            btn.disabled = true;

            try {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                let textoBruto = '';

                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const content = await page.getTextContent();
                    const strings = content.items.map(item => item.str);
                    textoBruto += strings.join(' ') + '\n';
                }

                if (!textoBruto.trim()) {
                    throw new Error('Não foi possível extrair texto deste PDF.');
                }

                btn.innerHTML = '<span class="loader"></span> Estruturando com IA...';

                const systemPrompt = `Você é um parser de currículos especialista em RH. Extraia os dados do texto bruto de currículo fornecido e retorne ESTRITAMENTE um objeto JSON válido com esta estrutura exata:
                {
                    "nome": "", "cargo": "", "local": "", "telefone": "", "email": "", "link": "",
                    "resumo": "", "habilidades": "lista separada por vírgulas",
                    "experiencias": [{ "cargo": "", "empresa": "", "periodo": "", "descricao": "bullet points iniciados com - " }],
                    "formacoes": [{ "curso": "", "instituicao": "", "periodo": "" }]
                }`;

                const jsonStr = await chamarIA(systemPrompt, textoBruto, true);
                const dadosExtraidos = JSON.parse(jsonStr);

                estado = {
                    nome: dadosExtraidos.nome || '',
                    cargo: dadosExtraidos.cargo || '',
                    local: dadosExtraidos.local || '',
                    telefone: dadosExtraidos.telefone || '',
                    email: dadosExtraidos.email || '',
                    link: dadosExtraidos.link || '',
                    resumo: dadosExtraidos.resumo || '',
                    habilidades: dadosExtraidos.habilidades || '',
                    experiencias: dadosExtraidos.experiencias?.length ? dadosExtraidos.experiencias : [{ cargo: '', empresa: '', periodo: '', descricao: '' }],
                    formacoes: dadosExtraidos.formacoes?.length ? dadosExtraidos.formacoes : [{ curso: '', instituicao: '', periodo: '' }]
                };

                preencherFormularios();
                atualizarCurriculo();
                alert('Currículo importado com sucesso!');

            } catch (e) {
                alert('Erro ao importar PDF: ' + e.message);
            } finally {
                btn.innerHTML = originalHtml;
                btn.disabled = false;
                event.target.value = '';
            }
        }

        async function extrairKeywordsIA() {
            const vagaTexto = document.getElementById('job-description').value.trim();
            if (!vagaTexto) {
                alert('Cole primeiro a descrição da vaga no campo acima.');
                return;
            }

            const btn = document.getElementById('btn-ai-keywords');
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<span class="loader"></span> Analisando...';
            btn.disabled = true;

            try {
                const systemPrompt = `Você é um especialista em sistemas ATS. Extraia as 15 palavras-chave, ferramentas e hard skills mais críticas da descrição da vaga. Retorne APENAS uma lista separada por vírgulas, sem explicações.`;
                const resposta = await chamarIA(systemPrompt, vagaTexto);
                aiExtractedKeywords = resposta.split(',').map(k => k.trim()).filter(Boolean);
                
                document.getElementById('ai-kw-status').innerText = '✨ Análise semântica por IA ativa';
                document.getElementById('ai-kw-status').className = 'text-[11px] text-indigo-600 font-semibold';
                analisarATS();
            } catch (e) {
                alert('Erro: ' + e.message);
            } finally {
                btn.innerHTML = originalHtml;
                btn.disabled = false;
            }
        }

        async function gerarResumoIA() {
            const btn = document.getElementById('btn-ai-resumo');
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<span class="loader"></span> Gerando...';
            btn.disabled = true;

            try {
                const vaga = document.getElementById('job-description').value;
                const contextoUsuario = `Cargo Alvo: ${estado.cargo} | Resumo Atual: ${estado.resumo} | Habilidades: ${estado.habilidades} | Experiências: ${estado.experiencias.map(e => `${e.cargo} na ${e.empresa}: ${e.descricao}`).join(' | ')} | Vaga Alvo: ${vaga}`;
                const systemPrompt = `Você é um redator especialista em currículos ATS. Crie um Resumo Profissional direto e de alto impacto (máximo 4 linhas, sem clichês). Incorpore palavras-chave da vaga alvo compatíveis com o perfil. Retorne APENAS o texto final.`;

                const novoResumo = await chamarIA(systemPrompt, contextoUsuario);
                document.getElementById('input-resumo').value = novoResumo.trim();
                atualizarCurriculo();
            } catch (e) {
                alert('Erro: ' + e.message);
            } finally {
                btn.innerHTML = originalHtml;
                btn.disabled = false;
            }
        }

        async function otimizarExperienciaIA(index) {
            const exp = estado.experiencias[index];
            if (!exp.descricao.trim() && !exp.cargo.trim()) {
                alert('Preencha pelo menos o cargo e um rascunho das atividades.');
                return;
            }

            const btn = document.getElementById(`btn-ai-exp-${index}`);
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<span class="loader"></span> Otimizando...';
            btn.disabled = true;

            try {
                const vaga = document.getElementById('job-description').value;
                const promptUsuario = `Cargo: ${exp.cargo} | Empresa: ${exp.empresa} | Atividades: ${exp.descricao} | Vaga desejada: ${vaga}`;
                const systemPrompt = `Reescreva as atividades desta experiência em 3 a 4 bullet points curtos orientados a resultados (verbos de ação e foco em impacto). Incorpore termos relevantes da vaga desejada sem inventar dados. Comece cada linha com "- ". Retorne APENAS os bullet points.`;

                const textoOtimizado = await chamarIA(systemPrompt, promptUsuario);
                estado.experiencias[index].descricao = textoOtimizado.trim();
                renderizarFormExperiencias();
                atualizarCurriculo();
            } catch (e) {
                alert('Erro: ' + e.message);
            } finally {
                btn.innerHTML = originalHtml;
                btn.disabled = false;
            }
        }

        function preencherFormularios() {
            document.getElementById('input-nome').value = estado.nome || '';
            document.getElementById('input-cargo').value = estado.cargo || '';
            document.getElementById('input-local').value = estado.local || '';
            document.getElementById('input-telefone').value = estado.telefone || '';
            document.getElementById('input-email').value = estado.email || '';
            document.getElementById('input-link').value = estado.link || '';
            document.getElementById('input-resumo').value = estado.resumo || '';
            document.getElementById('input-habilidades').value = estado.habilidades || '';
            renderizarFormExperiencias();
            renderizarFormFormacoes();
        }

        function renderizarFormExperiencias() {
            const container = document.getElementById('experiencias-form-list');
            container.innerHTML = '';
            estado.experiencias.forEach((exp, index) => {
                container.innerHTML += `
                    <div class="p-3 bg-slate-50 border border-slate-200 rounded space-y-2 relative">
                        <div class="flex justify-between items-center">
                            <span class="text-[11px] font-bold text-slate-400 uppercase">Experiência #${index + 1}</span>
                            <div class="flex items-center gap-2">
                                <button id="btn-ai-exp-${index}" onclick="otimizarExperienciaIA(${index})" class="text-[11px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold px-2 py-0.5 rounded transition">
                                    ✨ Otimizar com IA
                                </button>
                                <button onclick="removerExperiencia(${index})" class="text-xs text-red-500 hover:underline">Remover</button>
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <input type="text" placeholder="Cargo" value="${exp.cargo}" oninput="editarExp(${index}, 'cargo', this.value)" class="text-xs p-2 border border-slate-300 rounded bg-white">
                            <input type="text" placeholder="Empresa" value="${exp.empresa}" oninput="editarExp(${index}, 'empresa', this.value)" class="text-xs p-2 border border-slate-300 rounded bg-white">
                        </div>
                        <input type="text" placeholder="Período (Ex: Jan/2023 - Atual)" value="${exp.periodo}" oninput="editarExp(${index}, 'periodo', this.value)" class="w-full text-xs p-2 border border-slate-300 rounded bg-white">
                        <textarea rows="3" placeholder="Descreva suas entregas..." oninput="editarExp(${index}, 'descricao', this.value)" class="w-full text-xs p-2 border border-slate-300 rounded bg-white">${exp.descricao}</textarea>
                    </div>
                `;
            });
        }

        function renderizarFormFormacoes() {
            const container = document.getElementById('formacoes-form-list');
            container.innerHTML = '';
            estado.formacoes.forEach((form, index) => {
                container.innerHTML += `
                    <div class="p-3 bg-slate-50 border border-slate-200 rounded space-y-2 relative">
                        <button onclick="removerFormacao(${index})" class="absolute top-2 right-2 text-xs text-red-500 hover:underline">Remover</button>
                        <input type="text" placeholder="Curso / Graduação" value="${form.curso}" oninput="editarForm(${index}, 'curso', this.value)" class="w-full text-xs p-2 border border-slate-300 rounded bg-white">
                        <div class="grid grid-cols-2 gap-2">
                            <input type="text" placeholder="Instituição" value="${form.instituicao}" oninput="editarForm(${index}, 'instituicao', this.value)" class="text-xs p-2 border border-slate-300 rounded bg-white">
                            <input type="text" placeholder="Status / Ano (Ex: Cursando)" value="${form.periodo}" oninput="editarForm(${index}, 'periodo', this.value)" class="text-xs p-2 border border-slate-300 rounded bg-white">
                        </div>
                    </div>
                `;
            });
        }

        function adicionarExperiencia() { estado.experiencias.push({ cargo: '', empresa: '', periodo: '', descricao: '' }); renderizarFormExperiencias(); atualizarCurriculo(); }
        function removerExperiencia(index) { estado.experiencias.splice(index, 1); renderizarFormExperiencias(); atualizarCurriculo(); }
        function editarExp(index, campo, valor) { estado.experiencias[index][campo] = valor; atualizarCurriculo(); }
        function adicionarFormacao() { estado.formacoes.push({ curso: '', instituicao: '', periodo: '' }); renderizarFormFormacoes(); atualizarCurriculo(); }
        function removerFormacao(index) { estado.formacoes.splice(index, 1); renderizarFormFormacoes(); atualizarCurriculo(); }
        function editarForm(index, campo, valor) { estado.formacoes[index][campo] = valor; atualizarCurriculo(); }

        function atualizarCurriculo() {
            estado.nome = document.getElementById('input-nome').value;
            estado.cargo = document.getElementById('input-cargo').value;
            estado.local = document.getElementById('input-local').value;
            estado.telefone = document.getElementById('input-telefone').value;
            estado.email = document.getElementById('input-email').value;
            estado.link = document.getElementById('input-link').value;
            estado.resumo = document.getElementById('input-resumo').value;
            estado.habilidades = document.getElementById('input-habilidades').value;

            localStorage.setItem('ats_resume_mvp', JSON.stringify(estado));

            document.getElementById('prev-nome').innerText = estado.nome || 'SEU NOME COMPLETO';
            document.getElementById('prev-cargo').innerText = estado.cargo || 'Cargo Alvo';
            
            const contatos = [estado.local, estado.telefone, estado.email, estado.link].filter(Boolean);
            document.getElementById('prev-contato').innerText = contatos.length ? contatos.join(' • ') : 'Cidade, Estado • Telefone • E-mail • LinkedIn';

            const secResumo = document.getElementById('sec-resumo');
            if (estado.resumo.trim()) { secResumo.classList.remove('hidden'); document.getElementById('prev-resumo').innerText = estado.resumo; }
            else { secResumo.classList.add('hidden'); }

            const secExp = document.getElementById('sec-experiencia');
            const prevExp = document.getElementById('prev-experiencias');
            prevExp.innerHTML = '';
            const expsValidas = estado.experiencias.filter(e => e.cargo || e.empresa || e.descricao);
            
            if (expsValidas.length > 0) {
                secExp.classList.remove('hidden');
                expsValidas.forEach(exp => {
                    const linhas = exp.descricao.split('\n').filter(l => l.trim() !== '');
                    const listaHtml = linhas.map(l => `<li class="ml-4 list-disc">${l.replace(/^[-•*]\s*/, '')}</li>`).join('');
                    prevExp.innerHTML += `
                        <div>
                            <div class="flex justify-between items-baseline">
                                <h3 class="font-bold text-slate-900">${exp.cargo} ${exp.empresa ? `| <span class="font-normal">${exp.empresa}</span>` : ''}</h3>
                                <span class="text-xs text-slate-600 font-medium">${exp.periodo}</span>
                            </div>
                            ${listaHtml ? `<ul class="mt-1 space-y-0.5 text-slate-800">${listaHtml}</ul>` : ''}
                        </div>
                    `;
                });
            } else { secExp.classList.add('hidden'); }

            const secForm = document.getElementById('sec-formacao');
            const prevForm = document.getElementById('prev-formacoes');
            prevForm.innerHTML = '';
            const formsValidas = estado.formacoes.filter(f => f.curso || f.instituicao);

            if (formsValidas.length > 0) {
                secForm.classList.remove('hidden');
                formsValidas.forEach(f => {
                    prevForm.innerHTML += `
                        <div class="flex justify-between items-baseline">
                            <div><span class="font-bold text-slate-900">${f.curso}</span>${f.instituicao ? `<span> — ${f.instituicao}</span>` : ''}</div>
                            <span class="text-xs text-slate-600">${f.periodo}</span>
                        </div>
                    `;
                });
            } else { secForm.classList.add('hidden'); }

            const secHab = document.getElementById('sec-habilidades');
            if (estado.habilidades.trim()) { secHab.classList.remove('hidden'); document.getElementById('prev-habilidades').innerText = estado.habilidades; }
            else { secHab.classList.add('hidden'); }

            analisarATS();
        }

        function normalizarTexto(texto) {
            return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s+#]/g, " ");
        }

        function analisarATS() {
            const vagaTexto = document.getElementById('job-description').value;
            const badge = document.getElementById('ats-badge');
            const progress = document.getElementById('ats-progress');
            const missingBox = document.getElementById('missing-keywords-box');
            const missingList = document.getElementById('missing-keywords-list');

            if (!vagaTexto.trim()) {
                badge.innerText = 'Aguardando vaga...';
                badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700';
                progress.style.width = '0%';
                missingBox.classList.add('hidden');
                return;
            }

            let targetKeywords = [];
            if (aiExtractedKeywords.length > 0) {
                targetKeywords = aiExtractedKeywords;
            } else {
                const palavrasVaga = normalizarTexto(vagaTexto)
                    .split(/\s+/)
                    .filter(p => (p.length >= 4 || ['bi', 'c#', 'c++', 'sql', 'erp', 'crm', 'kpi', 'b2b', 'pdv'].includes(p)) && !stopwords.has(p));

                const frequencia = {};
                palavrasVaga.forEach(p => frequencia[p] = (frequencia[p] || 0) + 1);
                targetKeywords = Object.keys(frequencia).sort((a, b) => frequencia[b] - frequencia[a]).slice(0, 18);
            }

            if (targetKeywords.length === 0) return;

            const curriculoCompleto = normalizarTexto(
                `${estado.cargo} ${estado.resumo} ${estado.habilidades} ` +
                estado.experiencias.map(e => `${e.cargo} ${e.descricao}`).join(' ') + ' ' +
                estado.formacoes.map(f => f.curso).join(' ')
            );

            const encontradas = [];
            const faltantes = [];

            targetKeywords.forEach(kw => {
                if (curriculoCompleto.includes(normalizarTexto(kw))) encontradas.push(kw);
                else faltantes.push(kw);
            });

            const score = Math.round((encontradas.length / targetKeywords.length) * 100);
            progress.style.width = `${score}%`;

            if (score >= 75) {
                badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
                progress.className = 'bg-emerald-500 h-2.5 transition-all duration-300';
            } else if (score >= 45) {
                badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800';
                progress.className = 'bg-amber-500 h-2.5 transition-all duration-300';
            } else {
                badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-red-100 text-red-800';
                progress.className = 'bg-red-500 h-2.5 transition-all duration-300';
            }

            badge.innerText = `Match ATS: ${score}% (${encontradas.length}/${targetKeywords.length})`;

            if (faltantes.length > 0) {
                missingBox.classList.remove('hidden');
                missingList.innerHTML = faltantes.map(kw => `
                    <button onclick="inserirSkill('${kw.replace(/'/g, "\\'")}')" class="text-xs bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded transition">
                        + ${kw}
                    </button>
                `).join('');
            } else { missingBox.classList.add('hidden'); }
        }

        function inserirSkill(palavra) {
            const inputHab = document.getElementById('input-habilidades');
            const atual = inputHab.value.trim();
            const capitalizada = palavra.charAt(0).toUpperCase() + palavra.slice(1);
            inputHab.value = atual ? `${atual}, ${capitalizada}` : capitalizada;
            atualizarCurriculo();
        }

        function carregarExemplo() {
            aiExtractedKeywords = [];
            estado = {
                nome: 'Mariana Costa Oliveira',
                cargo: 'Analista de Inteligência Comercial e Trade Marketing',
                local: 'Vitória, ES',
                telefone: '(27) 99888-7766',
                email: 'mariana.oliveira@email.com',
                link: 'linkedin.com/in/marianacosta',
                resumo: 'Profissional com 5 anos de experiência em inteligência comercial, análise de dados e execução de trade marketing no varejo. Especialista em estruturação de KPIs, dashboards em Power BI e otimização de mix de produtos no PDV.',
                habilidades: 'Power BI, Excel Avançado, Análise de Dados, Trade Marketing, KPIs, Gestão de Estoque, Sell-out, Negociação B2B, SQL',
                experiencias: [
                    {
                        cargo: 'Analista Comercial Pleno',
                        empresa: 'Distribuidora Horizonte',
                        periodo: 'Mar/2023 - Atual',
                        descricao: '- Desenvolvi dashboards automatizados em Power BI para acompanhamento diário de sell-out e ruptura no PDV.\n- Aumentei em 18% a positivação de produtos estratégicos na região metropolitana através de análise de giro.\n- Conduzi reuniões mensais de performance com a equipe de promotores e supervisores.'
                    }
                ],
                formacoes: [
                    { curso: 'Graduação em Gestão Comercial', instituicao: 'Universidade Estácio', periodo: 'Concluído em 2022' }
                ]
            };
            preencherFormularios();
            atualizarCurriculo();
        }

        function limparDados() {
            if (confirm('Deseja apagar todos os campos do currículo?')) {
                localStorage.removeItem('ats_resume_mvp');
                aiExtractedKeywords = [];
                estado = {
                    nome: '', cargo: '', local: '', telefone: '', email: '', link: '',
                    resumo: '', habilidades: '',
                    experiencias: [{ cargo: '', empresa: '', periodo: '', descricao: '' }],
                    formacoes: [{ curso: '', instituicao: '', periodo: '' }]
                };
                document.getElementById('job-description').value = '';
                preencherFormularios();
                atualizarCurriculo();
            }
        }
    </script>
</body>
</html>
