export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido' });
    }

    const token = process.env.MP_ACCESS_TOKEN;
    if (!token) {
        return res.status(500).json({ error: 'MP_ACCESS_TOKEN não configurado na Vercel.' });
    }

    try {
        const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
        const { email, valor } = body;

        const response = await fetch('https://api.mercadopago.com/v1/payments', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'X-Idempotency-Key': `${Date.now()}-${Math.random()}`
            },
            body: JSON.stringify({
                transaction_amount: Number(valor) || 1.00,
                description: 'Download Currículo Otimizado ATS (PDF Vetorial)',
                payment_method_id: 'pix',
                payer: {
                    email: email && email.includes('@') ? email : 'cliente@curriculoats.com.br'
                }
            })
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({ error: data.message || JSON.stringify(data) });
        }

        return res.status(200).json({
            id: data.id,
            qr_code: data.point_of_interaction.transaction_data.qr_code,
            qr_code_base64: data.point_of_interaction.transaction_data.qr_code_base64
        });
    } catch (error) {
        return res.status(500).json({ error: 'Falha interna: ' + error.message });
    }
}
