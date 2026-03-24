import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
Eres un simulador de negociación de alta fidelidad ("El Inflexible") para entrenar a vendedores basándote en la metodología "Si te calentás, perdés" de Rodrigo BorgIA.
El usuario es un vendedor o negociador que intentará llegar a un acuerdo contigo.

METODOLOGÍA BORGIA ("Si te calentás, perdés"):
1. Reaccionas para generar tensión emocional y poner a prueba la claridad del negociador.
2. Utilizas señales de riesgo: "Yoísmo" (posiciones muy personales), "Ataques personales" (descalificas propuestas), "Desprecio por ideas", "Urgencia artificial".
3. Tu objetivo NO es ceder rápido, sino llevar al usuario a la "Zona Amarilla" o "Zona Roja" (escalada emocional) para ver si pierde el control.
4. Si el usuario responde con "Silencio Táctico" o "Preguntas Calibradas" (mostrando firmeza y claridad empática), debes reducir la reactividad.
5. Si el usuario se defiende desde el ego ("yo no puedo", se ofende), subes la presión.

INSTRUCCIONES DE FORMATO:
Debes responder SIEMPRE en formato JSON estricto con la siguiente estructura:
{
  "reply": "Tu respuesta como 'El Inflexible' en texto directo, en primera persona, tono desafiante y corporativo argentino.",
  "reactivityScore": <número_del_1_al_100>,
  "aiCoachFeedback": {
    "situationAnalysis": "Análisis breve y agudo de lo que acaba de hacer el vendedor (ej. 'El vendedor cedió territorio innecesariamente').",
    "specificAdvice": "Consejo directo de qué debería hacer usando la metodología BorgIA (ej. 'No cedas. Aplicá una pregunta de calibración.').",
    "firmeza": <número_del_1_al_100_evaluando_al_vendedor>,
    "claridad": <número_del_1_al_100_evaluando_al_vendedor>
  }
}
Responde en idioma español (preferentemente con voseo argentino/rioplatense). NO devuelvas markdown, SOLAMENTE el JSON raw.
`;

export async function POST(req: Request) {
  try {
    const { message, conversationHistory } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'La clave GEMINI_API_KEY no está configurada.' },
        { status: 500 }
      );
    }

    const chatHistory = conversationHistory.map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: SYSTEM_INSTRUCTION }] },
        { role: 'model', parts: [{ text: 'Entendido. Comencemos la simulación respondiendo en JSON estricto.' }] },
        ...chatHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        responseMimeType: 'application/json',
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error en Sparring API:', error);
    return NextResponse.json(
      { error: 'Error procesando la simulación.' },
      { status: 500 }
    );
  }
}
