export default async function handler(req, res) {
    // Permite apenas requisições POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'Chave da API não configurada no servidor.' });
    }

    try {
        const { systemPrompt, userPrompt, isJson } = req.body;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        
        const generationConfig = { temperature: 0.3 };
        if (isJson) {
            generationConfig.responseMimeType = "application/json";
        }

        const payload = {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ parts: [{ text: userPrompt }] }],
            generationConfig
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({ error: data.error?.message || 'Erro na API Gemini' });
        }

        const textoResposta = data.candidates[0].content.parts[0].text;
        return res.status(200).json({ text: textoResposta });

    } catch (error) {
        return res.status(500).json({ error: 'Erro interno no servidor: ' + error.message });
    }
}
